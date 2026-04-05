const { Bid, Profile, User } = require('../models');
const { Op, sequelize } = require('sequelize');
const { NotFoundError, ValidationError, ForbiddenError } = require('../utils/errors');
const { sendEmail } = require('../config/email');

class BidService {
  async placeBid(userId, bidAmount) {
    const user = await User.findByPk(userId);

    if (!user) {
      throw new NotFoundError('User not found');
    }

    if (user.sponsorshipBalance < bidAmount) {
      throw new ValidationError('Insufficient sponsorship balance');
    }

    const today = new Date().toISOString().split('T')[0];

    // Check if user already bid today
    const existingBid = await Bid.findOne({
      where: { userId, bidDate: today },
    });

    if (existingBid) {
      // Only allow increasing bids
      if (bidAmount <= existingBid.bidAmount) {
        throw new ValidationError('New bid must be higher than previous bid');
      }

      await existingBid.update({ bidAmount });
      return existingBid;
    }

    // Create new bid
    const bid = await Bid.create({
      userId,
      bidAmount,
      bidDate: today,
      bidStatus: 'pending',
    });

    return bid;
  }

  async getBidHistory(userId) {
    const bids = await Bid.findAll({
      where: { userId },
      order: [['bidDate', 'DESC']],
      include: [
        {
          model: User,
          attributes: ['id', 'email', 'firstName', 'lastName'],
        },
      ],
    });

    return bids;
  }

  async getTodaysBids() {
    const today = new Date().toISOString().split('T')[0];

    const bids = await Bid.findAll({
      where: { bidDate: today, bidStatus: 'pending' },
      order: [['bidAmount', 'DESC']],
      include: [
        {
          model: User,
          attributes: ['id', 'email', 'firstName', 'lastName'],
        },
      ],
    });

    return bids;
  }

  async selectWinner() {
    const today = new Date().toISOString().split('T')[0];

    // Get highest bid
    const winnerBid = await Bid.findOne({
      where: { bidDate: today, bidStatus: 'pending' },
      order: [['bidAmount', 'DESC']],
    });

    if (!winnerBid) {
      console.log('No bids for today');
      return null;
    }

    // Check monthly limit
    const currentMonth = new Date();
    const monthStart = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
    const monthEnd = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0);

    const profile = await Profile.findOne({ where: { userId: winnerBid.userId } });
    const currentWins = await Bid.count({
      where: {
        userId: winnerBid.userId,
        bidStatus: 'won',
        bidDate: { [Op.between]: [monthStart, monthEnd] },
      },
    });

    const monthlyLimit = parseInt(process.env.MONTHLY_BID_LIMIT);
    if (currentWins >= monthlyLimit && !profile.hasSpecialEventParticipation) {
      throw new ForbiddenError('Monthly bid limit reached');
    }

    // Update winner
    await winnerBid.update({ bidStatus: 'won' });

    // Update profile
    await profile.update({
      totalBidsWon: profile.totalBidsWon + 1,
      bidsWonThisMonth: profile.bidsWonThisMonth + 1,
    });

    // Mark all other bids as lost
    await Bid.update(
      { bidStatus: 'lost' },
      {
        where: {
          bidDate: today,
          bidStatus: 'pending',
          id: { [Op.ne]: winnerBid.id },
        },
      }
    );

    // Send notifications
    const winnerUser = await User.findByPk(winnerBid.userId);
    await sendEmail(
      winnerUser.email,
      'You won Alumni of the Day!',
      '<p>Congratulations! You have won today\'s Alumni of the Day bid</p>'
    );

    // Send loss notifications to other bidders
    const losingBids = await Bid.findAll({
      where: { bidDate: today, bidStatus: 'lost' },
      include: [{ model: User, attributes: ['email', 'firstName'] }],
    });

    for (const bid of losingBids) {
      await sendEmail(
        bid.User.email,
        'Alumni of the Day Bid Result',
        '<p>Unfortunately, you did not win today\'s bid. Try again tomorrow!</p>'
      );
    }

    return {
      winnerId: winnerBid.userId,
      winnerEmail: winnerUser.email,
      winnerName: `${winnerUser.firstName} ${winnerUser.lastName}`,
      bidAmount: winnerBid.bidAmount,
    };
  }

  async getFeaturedAlumnus() {
    const today = new Date().toISOString().split('T')[0];

    const winner = await Bid.findOne({
      where: { bidDate: today, bidStatus: 'won' },
      include: [
        {
          model: User,
          attributes: ['id', 'email', 'firstName', 'lastName'],
          include: [
            {
              model: Profile,
              attributes: [
                'id',
                'biography',
                'linkedinUrl',
                'profileImageUrl',
                'totalBidsWon',
              ],
            },
          ],
        },
      ],
    });

    if (!winner) {
      return null;
    }

    return {
      user: winner.User,
      bidAmount: winner.bidAmount,
    };
  }

  async resetMonthlyBidCount() {
    const allProfiles = await Profile.findAll();

    for (const profile of allProfiles) {
      await profile.update({ bidsWonThisMonth: 0 });
    }
  }
}

module.exports = new BidService();
