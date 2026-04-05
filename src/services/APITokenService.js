const { APIToken } = require('../models');
const { generateSecureToken } = require('../utils/crypto');
const { NotFoundError } = require('../utils/errors');

class APITokenService {
  async generateToken(userId, tokenName) {
    const token = generateSecureToken();

    const apiToken = await APIToken.create({
      userId,
      token,
      name: tokenName,
      expiresAt: null,
    });

    return {
      id: apiToken.id,
      token,
      name: apiToken.name,
      createdAt: apiToken.createdAt,
    };
  }

  async listTokens(userId) {
    const tokens = await APIToken.findAll({
      where: { userId },
      attributes: ['id', 'name', 'createdAt', 'lastUsedAt', 'revokedAt', 'expiresAt'],
    });

    return tokens;
  }

  async revokeToken(tokenId, userId) {
    const token = await APIToken.findOne({
      where: { id: tokenId, userId },
    });

    if (!token) {
      throw new NotFoundError('Token not found');
    }

    await token.update({ revokedAt: new Date() });

    return { message: 'Token revoked successfully' };
  }

  async getTokenUsageStats(userId) {
    const tokens = await APIToken.findAll({
      where: { userId },
      attributes: ['id', 'name', 'lastUsedAt', 'createdAt'],
    });

    return tokens;
  }
}

module.exports = new APITokenService();
