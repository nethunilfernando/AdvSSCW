const APITokenService = require('../services/APITokenService');

class APITokenController {
  async generateToken(req, res, next) {
    try {
      const userId = req.user.id;
      const { tokenName } = req.body;

      if (!tokenName) {
        return res.status(400).json({
          success: false,
          message: 'Token name is required',
        });
      }

      const token = await APITokenService.generateToken(userId, tokenName);

      res.status(201).json({
        success: true,
        message: 'API token generated successfully',
        data: token,
      });
    } catch (error) {
      next(error);
    }
  }

  async listTokens(req, res, next) {
    try {
      const userId = req.user.id;

      const tokens = await APITokenService.listTokens(userId);

      res.status(200).json({
        success: true,
        data: tokens,
      });
    } catch (error) {
      next(error);
    }
  }

  async revokeToken(req, res, next) {
    try {
      const userId = req.user.id;
      const { tokenId } = req.params;

      const result = await APITokenService.revokeToken(tokenId, userId);

      res.status(200).json({
        success: true,
        message: result.message,
      });
    } catch (error) {
      next(error);
    }
  }

  async getTokenUsageStats(req, res, next) {
    try {
      const userId = req.user.id;

      const stats = await APITokenService.getTokenUsageStats(userId);

      res.status(200).json({
        success: true,
        data: stats,
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new APITokenController();
