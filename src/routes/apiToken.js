const express = require('express');
const APITokenController = require('../controllers/APITokenController');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.post(
  '/generate',
  authenticate,
  (req, res, next) => APITokenController.generateToken(req, res, next)
);

router.get(
  '/list',
  authenticate,
  (req, res, next) => APITokenController.listTokens(req, res, next)
);

router.post(
  '/revoke/:tokenId',
  authenticate,
  (req, res, next) => APITokenController.revokeToken(req, res, next)
);

router.get(
  '/stats',
  authenticate,
  (req, res, next) => APITokenController.getTokenUsageStats(req, res, next)
);

module.exports = router;
