const express = require('express');
const BidController = require('../controllers/BidController');
const { authenticate } = require('../middleware/auth');
const { bidLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

// Place bid
router.post(
  '/place',
  authenticate,
  bidLimiter,
  (req, res, next) => BidController.placeBid(req, res, next)
);

// Get bid history
router.get(
  '/history/:userId',
  (req, res, next) => BidController.getBidHistory(req, res, next)
);

// Get today's bids
router.get(
  '/today',
  authenticate,
  (req, res, next) => BidController.getTodaysBids(req, res, next)
);

// Get featured alumnus (public endpoint)
router.get(
  '/featured',
  (req, res, next) => BidController.getFeaturedAlumnus(req, res, next)
);

module.exports = router;
