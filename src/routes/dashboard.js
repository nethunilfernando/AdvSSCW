const express = require('express');
const DashboardController = require('../controllers/DashboardController');

const router = express.Router();

router.get('/', (req, res, next) => DashboardController.index(req, res, next));
router.get('/data', (req, res, next) => DashboardController.data(req, res, next));
router.get('/login', (req, res) => DashboardController.login(req, res));
router.get('/register', (req, res) => DashboardController.register(req, res));
router.get('/reset-password', (req, res) => DashboardController.resetPassword(req, res));
router.get('/reset-password/:token', (req, res) => DashboardController.resetPasswordConfirm(req, res));
router.get('/verify-email/:token', (req, res) => DashboardController.verifyEmail(req, res));

module.exports = router;
