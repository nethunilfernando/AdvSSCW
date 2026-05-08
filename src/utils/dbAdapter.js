/**
 * Database Adapter
 * Uses real database if available, falls back to mock database for demo mode
 */

const sequelize = require('../config/database');
const mockDb = require('./mockDatabase');

let isDemoMode = false;

const dbAdapter = {
  async initialize() {
    try {
      await sequelize.sync();
      isDemoMode = false;
      console.log('✅ Using real MySQL database');
      return false;
    } catch (error) {
      console.warn('⚠️  MySQL unavailable - using demo mode (in-memory storage)');
      isDemoMode = true;
      return true;
    }
  },

  isDemoMode() {
    return isDemoMode;
  },

  setDemoMode(value) {
    isDemoMode = value;
  },

  // User operations
  async createUser(userData) {
    if (isDemoMode) {
      return await mockDb.createUser(userData);
    }
    const { User } = require('../models');
    return await User.create(userData);
  },

  async findUserByEmail(email) {
    if (isDemoMode) {
      return await mockDb.findUserByEmail(email);
    }
    const { User } = require('../models');
    return await User.findOne({ where: { email } });
  },

  async findUserById(id) {
    if (isDemoMode) {
      return await mockDb.findUserById(id);
    }
    const { User } = require('../models');
    return await User.findByPk(id);
  },

  async findUserByEmailVerificationToken(token) {
    if (isDemoMode) {
      return await mockDb.findUserByEmailVerificationToken(token);
    }
    const { User } = require('../models');
    return await User.findOne({ where: { emailVerificationToken: token } });
  },

  async findUserByPasswordResetToken(token) {
    if (isDemoMode) {
      return await mockDb.findUserByPasswordResetToken(token);
    }
    const { User } = require('../models');
    return await User.findOne({ where: { passwordResetToken: token } });
  },

  async updateUser(id, updates) {
    if (isDemoMode) {
      return await mockDb.updateUser(id, updates);
    }
    const { User } = require('../models');
    const user = await User.findByPk(id);
    if (!user) return null;
    return await user.update(updates);
  },

  // Profile operations
  async createProfile(profileData) {
    if (isDemoMode) {
      return await mockDb.createProfile(profileData);
    }
    const { Profile } = require('../models');
    return await Profile.create(profileData);
  },

  async findProfileByUserId(userId) {
    if (isDemoMode) {
      return await mockDb.findProfileByUserId(userId);
    }
    const { Profile } = require('../models');
    return await Profile.findOne({ where: { userId } });
  },

  async updateProfile(id, updates) {
    if (isDemoMode) {
      return await mockDb.updateProfile(id, updates);
    }
    const { Profile } = require('../models');
    const profile = await Profile.findByPk(id);
    if (!profile) return null;
    return await profile.update(updates);
  },

  // Bid operations
  async createBid(bidData) {
    if (isDemoMode) {
      return await mockDb.createBid(bidData);
    }
    const { Bid } = require('../models');
    return await Bid.create(bidData);
  },

  async findBidsByUserId(userId) {
    if (isDemoMode) {
      return await mockDb.findBidsByUserId(userId);
    }
    const { Bid } = require('../models');
    return await Bid.findAll({ where: { userId } });
  },

  async findBidByUserAndDate(userId, bidDate) {
    if (isDemoMode) {
      return await mockDb.findBidByUserAndDate(userId, bidDate);
    }
    const { Bid } = require('../models');
    return await Bid.findOne({ where: { userId, bidDate } });
  },

  async updateBid(id, updates) {
    if (isDemoMode) {
      return await mockDb.updateBid(id, updates);
    }
    const { Bid } = require('../models');
    const bid = await Bid.findByPk(id);
    if (!bid) return null;
    return await bid.update(updates);
  },

  // API Token operations
  async createAPIToken(tokenData) {
    if (isDemoMode) {
      return await mockDb.createAPIToken(tokenData);
    }
    const { APIToken } = require('../models');
    return await APIToken.create(tokenData);
  },

  async findAPITokenByToken(token) {
    if (isDemoMode) {
      return await mockDb.findAPITokenByToken(token);
    }
    const { APIToken } = require('../models');
    return await APIToken.findOne({ where: { token } });
  },

  async findAPITokensByUserId(userId) {
    if (isDemoMode) {
      return await mockDb.findAPITokensByUserId(userId);
    }
    const { APIToken } = require('../models');
    return await APIToken.findAll({ where: { userId } });
  },

  async updateAPIToken(id, updates) {
    if (isDemoMode) {
      return await mockDb.updateAPIToken(id, updates);
    }
    const { APIToken } = require('../models');
    const token = await APIToken.findByPk(id);
    if (!token) return null;
    return await token.update(updates);
  },

  // Utility
  getStats() {
    if (isDemoMode) {
      return { mode: 'DEMO', ...mockDb.getStats() };
    }
    return { mode: 'PRODUCTION' };
  },

  clear() {
    if (isDemoMode) {
      mockDb.clear();
    }
  },
};

module.exports = dbAdapter;
