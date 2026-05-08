/**
 * Mock In-Memory Database
 * Used for demo/testing when MySQL is not available
 */

class MockDatabase {
  constructor() {
    this.users = new Map();
    this.profiles = new Map();
    this.bids = new Map();
    this.apiTokens = new Map();
    this.userIdToEmail = new Map();
  }

  // ============= USERS =============
  async createUser(userData) {
    const { id, email, passwordHash, firstName, lastName, emailVerificationToken, emailVerificationTokenExpiry } = userData;
    
    if (this.userIdToEmail.has(email)) {
      throw new Error('User already exists');
    }

    const user = {
      id,
      email,
      passwordHash,
      firstName,
      lastName,
      isEmailVerified: false,
      emailVerificationToken,
      emailVerificationTokenExpiry,
      passwordResetToken: null,
      passwordResetTokenExpiry: null,
      sponsorshipBalance: 1000.00,
      lastLoginAt: null,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.users.set(id, user);
    this.userIdToEmail.set(email, id);
    
    return {
      dataValues: user,
      toJSON: () => user,
    };
  }

  async findUserByEmail(email) {
    const userId = this.userIdToEmail.get(email);
    if (!userId) return null;
    
    const user = this.users.get(userId);
    return user ? { dataValues: user, toJSON: () => user } : null;
  }

  async findUserById(id) {
    const user = this.users.get(id);
    return user ? { dataValues: user, toJSON: () => user } : null;
  }

  async findUserByEmailVerificationToken(token) {
    for (const user of this.users.values()) {
      if (user.emailVerificationToken === token) {
        return { dataValues: user, toJSON: () => user };
      }
    }
    return null;
  }

  async findUserByPasswordResetToken(token) {
    for (const user of this.users.values()) {
      if (user.passwordResetToken === token) {
        return { dataValues: user, toJSON: () => user };
      }
    }
    return null;
  }

  async updateUser(id, updates) {
    const user = this.users.get(id);
    if (!user) return null;

    const updated = { ...user, ...updates, updatedAt: new Date() };
    this.users.set(id, updated);
    
    return { dataValues: updated, toJSON: () => updated };
  }

  // ============= PROFILES =============
  async createProfile(profileData) {
    const { id, userId, ...rest } = profileData;
    
    const profile = {
      id,
      userId,
      biography: null,
      linkedinUrl: null,
      profileImageUrl: null,
      profileImageKey: null,
      totalBidsWon: 0,
      bidsWonThisMonth: 0,
      hasSpecialEventParticipation: false,
      createdAt: new Date(),
      updatedAt: new Date(),
      ...rest,
    };

    this.profiles.set(id, profile);
    return { dataValues: profile, toJSON: () => profile };
  }

  async findProfileByUserId(userId) {
    for (const profile of this.profiles.values()) {
      if (profile.userId === userId) {
        return { dataValues: profile, toJSON: () => profile };
      }
    }
    return null;
  }

  async updateProfile(id, updates) {
    const profile = this.profiles.get(id);
    if (!profile) return null;

    const updated = { ...profile, ...updates, updatedAt: new Date() };
    this.profiles.set(id, updated);
    
    return { dataValues: updated, toJSON: () => updated };
  }

  // ============= BIDS =============
  async createBid(bidData) {
    const { id, ...rest } = bidData;
    
    const bid = {
      id,
      bidStatus: 'pending',
      bidRound: 1,
      createdAt: new Date(),
      updatedAt: new Date(),
      ...rest,
    };

    this.bids.set(id, bid);
    return { dataValues: bid, toJSON: () => bid };
  }

  async findBidsByUserId(userId) {
    const userBids = [];
    for (const bid of this.bids.values()) {
      if (bid.userId === userId) {
        userBids.push({ dataValues: bid, toJSON: () => bid });
      }
    }
    return userBids;
  }

  async findBidByUserAndDate(userId, bidDate) {
    for (const bid of this.bids.values()) {
      if (bid.userId === userId && bid.bidDate.toISOString().split('T')[0] === bidDate.toISOString().split('T')[0]) {
        return { dataValues: bid, toJSON: () => bid };
      }
    }
    return null;
  }

  async updateBid(id, updates) {
    const bid = this.bids.get(id);
    if (!bid) return null;

    const updated = { ...bid, ...updates, updatedAt: new Date() };
    this.bids.set(id, updated);
    
    return { dataValues: updated, toJSON: () => updated };
  }

  // ============= API TOKENS =============
  async createAPIToken(tokenData) {
    const { id, ...rest } = tokenData;
    
    const token = {
      id,
      revokedAt: null,
      createdAt: new Date(),
      updatedAt: new Date(),
      ...rest,
    };

    this.apiTokens.set(id, token);
    return { dataValues: token, toJSON: () => token };
  }

  async findAPITokenByToken(tokenString) {
    for (const token of this.apiTokens.values()) {
      if (token.token === tokenString) {
        return { dataValues: token, toJSON: () => token };
      }
    }
    return null;
  }

  async findAPITokensByUserId(userId) {
    const userTokens = [];
    for (const token of this.apiTokens.values()) {
      if (token.userId === userId) {
        userTokens.push({ dataValues: token, toJSON: () => token });
      }
    }
    return userTokens;
  }

  async updateAPIToken(id, updates) {
    const token = this.apiTokens.get(id);
    if (!token) return null;

    const updated = { ...token, ...updates, updatedAt: new Date() };
    this.apiTokens.set(id, updated);
    
    return { dataValues: updated, toJSON: () => updated };
  }

  // ============= UTILITY =============
  clear() {
    this.users.clear();
    this.profiles.clear();
    this.bids.clear();
    this.apiTokens.clear();
    this.userIdToEmail.clear();
  }

  getStats() {
    return {
      totalUsers: this.users.size,
      totalProfiles: this.profiles.size,
      totalBids: this.bids.size,
      totalTokens: this.apiTokens.size,
    };
  }
}

// Create singleton instance
const mockDb = new MockDatabase();

module.exports = mockDb;
