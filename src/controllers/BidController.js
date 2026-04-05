const BidService = require('../services/BidService');

class BidController {
  async placeBid(req, res, next) {
    try {
      const userId = req.user.id;
      const { bidAmount } = req.body;

      const bid = await BidService.placeBid(userId, bidAmount);

      res.status(201).json({
        success: true,
        message: 'Bid placed successfully',
        data: bid,
      });
    } catch (error) {
      next(error);
    }
  }

  async getBidHistory(req, res, next) {
    try {
      const { userId } = req.params;

      const bids = await BidService.getBidHistory(userId);

      res.status(200).json({
        success: true,
        data: bids,
      });
    } catch (error) {
      next(error);
    }
  }

  async getTodaysBids(req, res, next) {
    try {
      const bids = await BidService.getTodaysBids();

      res.status(200).json({
        success: true,
        data: bids,
      });
    } catch (error) {
      next(error);
    }
  }

  async getFeaturedAlumnus(req, res, next) {
    try {
      const featured = await BidService.getFeaturedAlumnus();

      if (!featured) {
        return res.status(200).json({
          success: true,
          message: 'No featured alumnus for today',
          data: null,
        });
      }

      res.status(200).json({
        success: true,
        data: featured,
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new BidController();
