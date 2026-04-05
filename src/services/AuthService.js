const { User } = require('../models');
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
    try {
      const verificationUrl = `${process.env.API_BASE_URL}/auth/verify-email/${emailVerificationToken}`;
      await sendEmail({
        to: email,
        subject: 'Verify Your Email - Alumni Platform',
        html: `<p>Click <a href="${verificationUrl}">here</a> to verify your email</p>`,
      });
    } catch (emailError) {
      console.warn('Email sending failed (demo mode):', emailError.message);
    }

    return {
      userId: user.dataValues.id,
      email: user.dataValues.email,
      firstName: user.dataValues.firstName,
      lastName: user.dataValues.lastName,
    };
    await sendEmail(
      email,
      'Email Verification',
      `<p>Click <a href="${verificationUrl}">here</a> to verify your email</p>`
    );

    return {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
    };
  }

  async verifyEmail(token) {
    const user = await User.findOne({
      where: { emailVerificationToken: token },
    });

    if (!user) {
      throw new ValidationError('Invalid verification token');
    }

    if (new Date() > user.emailVerificationTokenExpiry) {
      throw new ValidationError('Verification token has expired');
    }

    await user.update({
      isEmailVerified: true,
      emailVerificationToken: null,
      emailVerificationTokenExpiry: null,
    });

    return user;
  }

  async login(email, password) {
    const user = await User.findOne({ where: { email } });

    if (!user || !await comparePassword(password, user.passwordHash)) {
      throw new UnauthorizedError('Invalid email or password');
    }

    if (!user.isEmailVerified) {
      throw new UnauthorizedError('Email not verified. Please check your email for verification link');
    }

    if (!user.isActive) {
      throw new UnauthorizedError('Account is inactive');
    }

    await user.update({ lastLoginAt: new Date() });

    const token = generateToken({ id: user.id, email: user.email });
    const refreshToken = generateRefreshToken({ id: user.id });

    return {
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
      },
      token,
      refreshToken,
    };
  }

  async initiatePasswordReset(email) {
    const user = await User.findOne({ where: { email } });

    if (!user) {
      // Don't reveal if email exists
      return { message: 'If email exists, reset link will be sent' };
    }

    const passwordResetToken = generatePasswordResetToken();

    await user.update({
      passwordResetToken,
      passwordResetTokenExpiry: new Date(Date.now() + 1 * 60 * 60 * 1000),
    });

    const resetUrl = `${process.env.API_BASE_URL}/auth/reset-password/${passwordResetToken}`;
    await sendEmail(
      email,
      'Password Reset',
      `<p>Click <a href="${resetUrl}">here</a> to reset your password</p>`
    );

    return { message: 'Reset link sent to email' };
  }

  async resetPassword(token, newPassword) {
    const user = await User.findOne({
      where: { passwordResetToken: token },
    });

    if (!user) {
      throw new ValidationError('Invalid reset token');
    }

    if (new Date() > user.passwordResetTokenExpiry) {
      throw new ValidationError('Reset token has expired');
    }

    if (!validatePassword(newPassword)) {
      throw new ValidationError(
        'Password must be at least 8 characters, contain uppercase, number, and special character'
      );
    }

    const passwordHash = await hashPassword(newPassword);

    await user.update({
      passwordHash,
      passwordResetToken: null,
      passwordResetTokenExpiry: null,
    });

    return user;
  }
}

module.exports = new AuthService();
