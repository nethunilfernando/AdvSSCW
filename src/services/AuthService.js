const { hashPassword, comparePassword } = require('../utils/crypto');
const { generateToken, generateRefreshToken, generateEmailVerificationToken, generatePasswordResetToken } = require('../utils/jwt');
const { validateEmail, validateUniversityEmail, validatePassword } = require('../utils/validation');
const { ConflictError, ValidationError, UnauthorizedError } = require('../utils/errors');
const { sendEmail } = require('../config/email');
const dbAdapter = require('../utils/dbAdapter');
const { v4: uuidv4 } = require('uuid');

class AuthService {
  async register(email, password, firstName, lastName) {
    // Validate email format
    if (!validateEmail(email)) {
      throw new ValidationError('Invalid email format');
    }

    // Validate university email
    if (!validateUniversityEmail(email)) {
      throw new ValidationError('Only university domain emails are allowed');
    }

    // Validate password
    if (!validatePassword(password)) {
      throw new ValidationError(
        'Password must be at least 8 characters, contain uppercase, number, and special character'
      );
    }

    // Check for existing user
    const existingUser = await dbAdapter.findUserByEmail(email);
    if (existingUser) {
      throw new ConflictError('User already exists with this email');
    }

    // Hash password
    const passwordHash = await hashPassword(password);

    // Generate email verification token
    const emailVerificationToken = generateEmailVerificationToken();

    // Create user
    const user = await dbAdapter.createUser({
      id: uuidv4(),
      email,
      passwordHash,
      firstName,
      lastName,
      emailVerificationToken,
      emailVerificationTokenExpiry: new Date(Date.now() + 24 * 60 * 60 * 1000),
    });

    // Send verification email (in demo mode, this will be skipped)
    const verificationUrl = `${this.getClientBaseUrl()}/dashboard/verify-email/${emailVerificationToken}`;
    try {
      await sendEmail(
        email,
        'Verify Your Email - Alumni Platform',
        `<p>Click <a href="${verificationUrl}">here</a> to verify your email.</p>`
      );
    } catch (emailError) {
      console.warn('Email sending failed (demo mode):', emailError.message);
    }

    const response = {
      userId: user.dataValues.id,
      email: user.dataValues.email,
      firstName: user.dataValues.firstName,
      lastName: user.dataValues.lastName,
    };

    if (process.env.NODE_ENV !== 'production') {
      response.verificationUrl = verificationUrl;
    }

    return response;
  }

  async verifyEmail(token) {
    const user = await dbAdapter.findUserByEmailVerificationToken(token);

    if (!user) {
      throw new ValidationError('Invalid verification token');
    }

    const userData = this.toPlainUser(user);

    if (new Date() > new Date(userData.emailVerificationTokenExpiry)) {
      throw new ValidationError('Verification token has expired');
    }

    const updatedUser = await dbAdapter.updateUser(userData.id, {
      isEmailVerified: true,
      emailVerificationToken: null,
      emailVerificationTokenExpiry: null,
    });

    return this.toPlainUser(updatedUser);
  }

  async login(email, password) {
    const user = await dbAdapter.findUserByEmail(email);
    const userData = user ? this.toPlainUser(user) : null;

    if (!userData || !await comparePassword(password, userData.passwordHash)) {
      throw new UnauthorizedError('Invalid email or password');
    }

    if (!userData.isEmailVerified) {
      throw new UnauthorizedError('Email not verified. Please check your email for verification link');
    }

    if (!userData.isActive) {
      throw new UnauthorizedError('Account is inactive');
    }

    await dbAdapter.updateUser(userData.id, { lastLoginAt: new Date() });

    const token = generateToken({ id: userData.id, email: userData.email });
    const refreshToken = generateRefreshToken({ id: userData.id });

    return {
      user: {
        id: userData.id,
        email: userData.email,
        firstName: userData.firstName,
        lastName: userData.lastName,
      },
      token,
      refreshToken,
    };
  }

  async initiatePasswordReset(email) {
    const user = await dbAdapter.findUserByEmail(email);

    if (!user) {
      // Don't reveal if email exists
      return { message: 'If email exists, reset link will be sent' };
    }

    const passwordResetToken = generatePasswordResetToken();
    const userData = this.toPlainUser(user);

    await dbAdapter.updateUser(userData.id, {
      passwordResetToken,
      passwordResetTokenExpiry: new Date(Date.now() + 1 * 60 * 60 * 1000),
    });

    const resetUrl = `${this.getClientBaseUrl()}/dashboard/reset-password/${passwordResetToken}`;
    try {
      await sendEmail(
        email,
        'Password Reset',
        `<p>Click <a href="${resetUrl}">here</a> to reset your password.</p>`
      );
    } catch (emailError) {
      console.warn('Password reset email failed (demo mode):', emailError.message);
    }

    const response = { message: 'Reset link sent to email' };
    if (process.env.NODE_ENV !== 'production') {
      response.resetUrl = resetUrl;
    }
    return response;
  }

  async resetPassword(token, newPassword) {
    const user = await dbAdapter.findUserByPasswordResetToken(token);

    if (!user) {
      throw new ValidationError('Invalid reset token');
    }

    const userData = this.toPlainUser(user);

    if (new Date() > new Date(userData.passwordResetTokenExpiry)) {
      throw new ValidationError('Reset token has expired');
    }

    if (!validatePassword(newPassword)) {
      throw new ValidationError(
        'Password must be at least 8 characters, contain uppercase, number, and special character'
      );
    }

    const passwordHash = await hashPassword(newPassword);

    const updatedUser = await dbAdapter.updateUser(userData.id, {
      passwordHash,
      passwordResetToken: null,
      passwordResetTokenExpiry: null,
    });

    return this.toPlainUser(updatedUser);
  }

  getClientBaseUrl() {
    return process.env.CLIENT_BASE_URL || process.env.API_BASE_URL || `http://localhost:${process.env.PORT || 3000}`;
  }

  toPlainUser(user) {
    return user?.toJSON ? user.toJSON() : user?.dataValues || user;
  }
}

module.exports = new AuthService();
