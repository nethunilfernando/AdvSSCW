const cron = require('node-cron');
const BidService = require('../services/BidService');

const startBidWinnerCron = () => {
  // Run at midnight every day
  cron.schedule(process.env.MIDNIGHT_CRON || '0 0 * * *', async () => {
    try {
      console.log('Running bid winner selection cron job...');
      const winner = await BidService.selectWinner();
      if (winner) {
        console.log(`Winner selected: ${winner.winnerName} with bid ${winner.bidAmount}`);
      }
    } catch (error) {
      console.error('Cron job error:', error);
    }
  });

  console.log('Bid winner cron job started');
};

module.exports = { startBidWinnerCron };
