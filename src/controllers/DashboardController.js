const DashboardService = require('../services/DashboardService');

class DashboardController {
  async index(req, res, next) {
    try {
      const viewModel = await DashboardService.getDashboard(req.query);
      res.render('dashboard/index', {
        title: 'AR Alumni University Dashboard',
        ...viewModel,
      });
    } catch (error) {
      next(error);
    }
  }

  async data(req, res, next) {
    try {
      const data = await DashboardService.getDashboard(req.query);
      res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  login(req, res) {
    res.render('auth/login', {
      title: 'Login',
      mode: 'login',
    });
  }

  register(req, res) {
    res.render('auth/login', {
      title: 'Register',
      mode: 'register',
    });
  }

  resetPassword(req, res) {
    res.render('auth/login', {
      title: 'Reset Password',
      mode: 'reset',
    });
  }

  resetPasswordConfirm(req, res) {
    res.render('auth/login', {
      title: 'Set New Password',
      mode: 'reset-confirm',
      token: req.params.token,
    });
  }

  verifyEmail(req, res) {
    res.render('auth/verify', {
      title: 'Verify Email',
      token: req.params.token,
    });
  }
}

module.exports = new DashboardController();
