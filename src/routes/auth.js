const express = require('express');
const AuthController = require('../controllers/AuthController');
const { authValidation, validationErrorHandler } = require('../utils/validation');
const { authLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

router.post(
  '/register',
  authLimiter,
  authValidation.register,
  validationErrorHandler,
  (req, res, next) => AuthController.register(req, res, next)
);

router.get('/verify-email/:token', (req, res, next) =>
  AuthController.verifyEmail(req, res, next)
);

router.post(
  '/login',
  authLimiter,
  authValidation.login,
  validationErrorHandler,
  (req, res, next) => AuthController.login(req, res, next)
);

router.post('/forgot-password', (req, res, next) =>
  AuthController.initiatePasswordReset(req, res, next)
);

router.post('/reset-password/:token', (req, res, next) =>
  AuthController.resetPassword(req, res, next)
);

module.exports = router;
