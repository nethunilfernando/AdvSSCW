const AuthService = require('../services/AuthService');
const { validationErrorHandler } = require('../utils/validation');

class AuthController {
  async register(req, res, next) {
    try {
      validationErrorHandler(req, res, () => {});

      const { email, password, firstName, lastName } = req.body;

      const user = await AuthService.register(email, password, firstName, lastName);

      res.status(201).json({
        success: true,
        message: 'Registration successful. Please check your email for verification link',
        data: user,
      });
    } catch (error) {
      next(error);
    }
  }

  async verifyEmail(req, res, next) {
    try {
      const { token } = req.params;

      const user = await AuthService.verifyEmail(token);

      res.status(200).json({
        success: true,
        message: 'Email verified successfully',
        data: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async login(req, res, next) {
    try {
      validationErrorHandler(req, res, () => {});

      const { email, password } = req.body;

      const result = await AuthService.login(email, password);

      res.status(200).json({
        success: true,
        message: 'Login successful',
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  async initiatePasswordReset(req, res, next) {
    try {
      const { email } = req.body;

      const result = await AuthService.initiatePasswordReset(email);

      res.status(200).json({
        success: true,
        message: result.message,
      });
    } catch (error) {
      next(error);
    }
  }

  async resetPassword(req, res, next) {
    try {
      const { token } = req.params;
      const { newPassword } = req.body;

      await AuthService.resetPassword(token, newPassword);

      res.status(200).json({
        success: true,
        message: 'Password reset successful',
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new AuthController();
