const cron = require('node-cron');
const BidService = require('../services/BidService');

const startMonthlyResetCron = () => {
  // Run on the first day of every month at midnight
  cron.schedule('0 0 1 * *', async () => {
    try {
      console.log('Running monthly bid count reset cron job...');
      await BidService.resetMonthlyBidCount();
      console.log('Monthly bid counts reset successfully');
    } catch (error) {
      console.error('Monthly reset cron job error:', error);
    }
  });

  console.log('Monthly reset cron job started');
};

module.exports = { startMonthlyResetCron };
