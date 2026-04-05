const jwt = require('jsonwebtoken');
const { UnauthorizedError } = require('./errors');

const generateToken = (payload, expiresIn = process.env.JWT_EXPIRY) => {
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn });
};

const generateRefreshToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_REFRESH_EXPIRY });
};

const verifyToken = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    throw new UnauthorizedError('Invalid or expired token');
  }
};

const generateEmailVerificationToken = () => {
  return jwt.sign(
    { purpose: 'email-verification' },
    process.env.JWT_SECRET,
    { expiresIn: `${process.env.EMAIL_VERIFICATION_EXPIRY}h` }
  );
};

const generatePasswordResetToken = () => {
  return jwt.sign(
    { purpose: 'password-reset' },
    process.env.JWT_SECRET,
    { expiresIn: `${process.env.PASSWORD_RESET_EXPIRY}h` }
  );
};

module.exports = {
  generateToken,
  generateRefreshToken,
  verifyToken,
  generateEmailVerificationToken,
  generatePasswordResetToken,
};
