const { verifyToken } = require('../utils/jwt');
const { UnauthorizedError } = require('../utils/errors');
const { User } = require('../models');

const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedError('Missing or invalid authorization header');
    }

    const token = authHeader.substring(7);
    const decoded = verifyToken(token);
    
    const user = await User.findByPk(decoded.id);
    if (!user || !user.isActive) {
      throw new UnauthorizedError('User not found or inactive');
    }

    if (!user.isEmailVerified) {
      throw new UnauthorizedError('Email not verified');
    }

    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
};

const authenticateAPIKey = async (req, res, next) => {
  try {
    const { APIToken } = require('../models');
    const apiKey = req.headers['x-api-key'];

    if (!apiKey) {
      throw new UnauthorizedError('Missing API key');
    }

    const token = await APIToken.findOne({
      where: { token: apiKey },
      include: ['User'],
    });

    if (!token || token.revokedAt || (token.expiresAt && new Date() > token.expiresAt)) {
      throw new UnauthorizedError('Invalid or expired API key');
    }

    await token.update({ lastUsedAt: new Date() });
    req.user = token.User;
    req.apiToken = token;
    next();
  } catch (error) {
    next(error);
  }
};

const authorizeEmailVerified = (req, res, next) => {
  if (!req.user.isEmailVerified) {
    return res.status(403).json({
      success: false,
      message: 'Email verification required',
    });
  }
  next();
};

module.exports = {
  authenticate,
  authenticateAPIKey,
  authorizeEmailVerified,
};
