const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const sequelize = require('./config/database');
const dbAdapter = require('./utils/dbAdapter');
const errorHandler = require('./middleware/errorHandler');
const { generalLimiter } = require('./middleware/rateLimiter');
const { startBidWinnerCron } = require('./cron/bidWinnerCron');
const { startMonthlyResetCron } = require('./cron/monthlyResetCron');

// Import routes
const authRoutes = require('./routes/auth');
const profileRoutes = require('./routes/profile');
const bidRoutes = require('./routes/bid');
const apiTokenRoutes = require('./routes/apiToken');
const dashboardRoutes = require('./routes/dashboard');

// Initialize Express app
const app = express();

// EJS dashboard setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Security middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      'upgrade-insecure-requests': null,
    },
  },
}));
app.use(cors({
  origin: process.env.CORS_ORIGIN?.split(',') || '*',
  credentials: true,
}));

// Body parser middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Serve static files for uploads
app.use('/uploads', express.static('uploads'));
app.use('/public', express.static(path.join(__dirname, 'public')));

// Rate limiting
app.use(generalLimiter);

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  });
});

app.get('/', (req, res) => {
  res.redirect('/dashboard');
});

// Routes
app.use('/dashboard', dashboardRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/profiles', profileRoutes);
app.use('/api/bids', bidRoutes);
app.use('/api/tokens', apiTokenRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

// Error handling middleware
app.use(errorHandler);

// Database sync and start server
const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    // Initialize database adapter (uses real DB if available, falls back to demo mode)
    await dbAdapter.initialize();

    // Start cron jobs
    startBidWinnerCron();
    startMonthlyResetCron();

    // Start server
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📡 Environment: ${process.env.NODE_ENV}`);
      console.log(`📊 Database: ${dbAdapter.isDemoMode() ? 'DEMO MODE (In-Memory)' : 'MySQL'}`);
      console.log(`🔗 API Base: ${process.env.API_BASE_URL}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

// Handle graceful shutdown
process.on('SIGTERM', async () => {
  console.log('SIGTERM received, closing database connection');
  await sequelize.close();
  process.exit(0);
});

module.exports = app;
