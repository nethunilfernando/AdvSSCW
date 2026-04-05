# Alumni Influencer Platform - Complete File Structure

## Project Root Files

```
alumni-influencer-platform/
│
├── 📄 package.json
│   └─ All dependencies and npm scripts
│
├── 📄 .env.example
│   └─ Environment variables template
│
├── 📄 .gitignore
│   └─ Git ignore patterns
│
├── 📚 Documentation Files
│   ├── README.md ........................ Main project documentation
│   ├── SETUP.md ......................... Step-by-step setup guide
│   ├── API_DOCUMENTATION.md ............ Complete API reference
│   ├── DATABASE_SETUP.sql .............. Database schema SQL
│   ├── DEPLOYMENT.md ................... Deployment guide
│   ├── PROJECT_SUMMARY.md .............. Project overview
│   └── FILE_STRUCTURE.md ............... This file
│
├── 📱 Testing Files
│   └── Alumni-Platform-API.postman_collection.json
│       └─ Postman API collection
│
├── 📁 src/ .............................. Source code directory
├── 📁 uploads/ .......................... User uploads directory
├── 📁 migrations/ ....................... Database migrations (optional)
└── 📁 node_modules/ (after npm install)
```

---

## Source Code Directory Structure

### src/config/
Configuration modules for external services
```
src/config/
├── database.js ......................... Sequelize MySQL configuration
└── email.js ............................ Nodemailer SMTP configuration
```

### src/models/
Sequelize ORM models with relationships
```
src/models/
├── User.js ............................. User model (authentication)
├── Profile.js .......................... User profile model
├── Degree.js ........................... Education model
├── Certification.js .................... Certifications model
├── License.js .......................... Professional licenses model
├── ShortCourse.js ...................... Short courses model
├── EmploymentHistory.js ................ Employment model
├── Bid.js .............................. Bidding records model
├── APIToken.js ......................... API tokens model
└── index.js ............................ Model associations & exports
```

### src/controllers/
Request handlers and response coordinators
```
src/controllers/
├── AuthController.js ................... Authentication endpoints
│   ├─ register()
│   ├─ verifyEmail()
│   ├─ login()
│   ├─ initiatePasswordReset()
│   └─ resetPassword()
│
├── ProfileController.js ................ Profile management endpoints
│   ├─ createProfile()
│   ├─ getProfile()
│   ├─ updateProfile()
│   ├─ uploadProfileImage()
│   ├─ addDegree()
│   ├─ getDegrees()
│   ├─ updateDegree()
│   ├─ deleteDegree()
│   ├─ addCertification()
│   ├─ getCertifications()
│   ├─ updateCertification()
│   ├─ deleteCertification()
│   ├─ addLicense()
│   ├─ getLicenses()
│   ├─ updateLicense()
│   ├─ deleteLicense()
│   ├─ addShortCourse()
│   ├─ getShortCourses()
│   ├─ updateShortCourse()
│   ├─ deleteShortCourse()
│   ├─ addEmploymentHistory()
│   ├─ getEmploymentHistory()
│   ├─ updateEmploymentHistory()
│   └─ deleteEmploymentHistory()
│
├── BidController.js ................... Bidding endpoints
│   ├─ placeBid()
│   ├─ getBidHistory()
│   ├─ getTodaysBids()
│   └─ getFeaturedAlumnus()
│
└── APITokenController.js .............. API token management
    ├─ generateToken()
    ├─ listTokens()
    ├─ revokeToken()
    └─ getTokenUsageStats()
```

### src/services/
Business logic and database operations
```
src/services/
├── AuthService.js ..................... Authentication logic
│   ├─ register() ...................... Validate & create user
│   ├─ verifyEmail() ................... Email verification
│   ├─ login() ......................... Authenticate user
│   ├─ initiatePasswordReset() ......... Send reset email
│   └─ resetPassword() ................. Update password
│
├── ProfileService.js .................. Profile management logic
│   ├─ createProfile()
│   ├─ getProfile()
│   ├─ updateProfile()
│   ├─ uploadProfileImage()
│   ├─ addDegree() ... deleteDegree()
│   ├─ addCertification() ... deleteCertification()
│   ├─ addLicense() ... deleteLicense()
│   ├─ addShortCourse() ... deleteShortCourse()
│   ├─ addEmploymentHistory() ... deleteEmploymentHistory()
│
├── BidService.js ...................... Bidding logic
│   ├─ placeBid() ...................... Place/update bid
│   ├─ getBidHistory() ................. Get user bids
│   ├─ getTodaysBids() ................. Get current bids
│   ├─ selectWinner() .................. Select daily winner
│   ├─ getFeaturedAlumnus() ............ Get today's winner
│   └─ resetMonthlyBidCount() .......... Reset monthly counts
│
└── APITokenService.js ................. API token logic
    ├─ generateToken()
    ├─ listTokens()
    ├─ revokeToken()
    └─ getTokenUsageStats()
```

### src/routes/
Express route definitions
```
src/routes/
├── auth.js ............................ Authentication routes (6 endpoints)
│   ├─ POST /register
│   ├─ GET /verify-email/:token
│   ├─ POST /login
│   ├─ POST /forgot-password
│   └─ POST /reset-password/:token
│
├── profile.js ......................... Profile routes (23 endpoints)
│   ├─ POST / (create profile)
│   ├─ GET /:userId
│   ├─ PUT / (update)
│   ├─ POST /upload-image
│   ├─ Degrees: POST, GET, PUT, DELETE
│   ├─ Certifications: POST, GET, PUT, DELETE
│   ├─ Licenses: POST, GET, PUT, DELETE
│   ├─ ShortCourses: POST, GET, PUT, DELETE
│   └─ Employment: POST, GET, PUT, DELETE
│
├── bid.js ............................. Bidding routes (4 endpoints)
│   ├─ POST /place
│   ├─ GET /history/:userId
│   ├─ GET /today
│   └─ GET /featured
│
└── apiToken.js ........................ API token routes (4 endpoints)
    ├─ POST /generate
    ├─ GET /list
    ├─ POST /revoke/:tokenId
    └─ GET /stats
```

### src/middleware/
Express middleware functions
```
src/middleware/
├── auth.js ............................ Authentication middleware
│   ├─ authenticate() .................. JWT verification
│   ├─ authenticateAPIKey() ............ API key verification
│   └─ authorizeEmailVerified() ........ Email verification check
│
├── errorHandler.js .................... Global error handling
│   └─ errorHandler() .................. Error response formatting
│
├── rateLimiter.js ..................... Rate limiting
│   ├─ generalLimiter .................. 100 req/15min
│   ├─ authLimiter ..................... 5 req/15min
│   └─ bidLimiter ...................... 10 req/1min
│
└── fileUpload.js ...................... File upload handling
    └─ uploadMiddleware ................ Multer configuration
```

### src/utils/
Utility functions and helpers
```
src/utils/
├── errors.js .......................... Custom error classes
│   ├─ AppError
│   ├─ ValidationError
│   ├─ UnauthorizedError
│   ├─ ForbiddenError
│   ├─ NotFoundError
│   └─ ConflictError
│
├── validation.js ...................... Input validation functions
│   ├─ validateEmail()
│   ├─ validateUniversityEmail()
│   ├─ validatePassword()
│   ├─ validateURL()
│   ├─ validateLinkedInURL()
│   ├─ authValidation rules
│   └─ profileValidation rules
│
├── jwt.js ............................. JWT token utilities
│   ├─ generateToken()
│   ├─ generateRefreshToken()
│   ├─ verifyToken()
│   ├─ generateEmailVerificationToken()
│   └─ generatePasswordResetToken()
│
└── crypto.js .......................... Cryptography utilities
    ├─ hashPassword()
    ├─ comparePassword()
    ├─ generateSecureToken()
    └─ generateUUID()
```

### src/cron/
Scheduled tasks (cron jobs)
```
src/cron/
├── bidWinnerCron.js ................... Daily bid winner selection
│   └─ startBidWinnerCron() ............ Runs at midnight daily
│
└── monthlyResetCron.js ................ Monthly bid count reset
    └─ startMonthlyResetCron() ......... Runs 1st of month
```

### src/server.js
Main application file
```
src/server.js
├─ Express app initialization
├─ Security middleware setup (Helmet, CORS)
├─ Body parser configuration
├─ Route registration
├─ Error handler registration
├─ Database synchronization
├─ Cron job initialization
└─ Server startup and graceful shutdown
```

---

## File Descriptions

### Documentation Files

| File | Size | Purpose |
|------|------|---------|
| README.md | 14KB | Project overview, features, setup |
| SETUP.md | 7KB | Step-by-step installation guide |
| API_DOCUMENTATION.md | 15KB | Complete API endpoint reference |
| DATABASE_SETUP.sql | 9KB | Database schema and SQL |
| DEPLOYMENT.md | 12KB | Production deployment guide |
| PROJECT_SUMMARY.md | 10KB | Project overview and checklist |
| FILE_STRUCTURE.md | This file | File organization |

### Configuration Files

| File | Purpose |
|------|---------|
| .env.example | Environment variables template |
| .gitignore | Git ignore patterns |
| package.json | NPM dependencies and scripts |

### API Collection

| File | Purpose |
|------|---------|
| Alumni-Platform-API.postman_collection.json | Postman API collection for testing |

---

## Statistics

### Code Files
- **Total Files:** 35+
- **JavaScript Files:** 27
- **Configuration Files:** 3
- **Documentation:** 7
- **Database:** 1 SQL file

### Lines of Code (Estimated)
- **Models:** 400 lines
- **Controllers:** 600 lines
- **Services:** 800 lines
- **Routes:** 150 lines
- **Middleware:** 200 lines
- **Utils:** 350 lines
- **Server:** 50 lines
- **Cron:** 50 lines
- **Total:** ~3,500 lines

### Endpoints
- **Total:** 38 endpoints
- **Authentication:** 6
- **Profiles:** 23
- **Bidding:** 4
- **API Tokens:** 4
- **Health:** 1

---

## Key Features by File

### Authentication (AuthService.js)
- University email validation
- Strong password requirements
- Email verification
- JWT token generation
- Password reset flow

### Profile Management (ProfileService.js)
- Multiple education records
- Professional development tracking
- Employment history
- Image upload handling
- Complete CRUD operations

### Bidding (BidService.js)
- Blind bidding logic
- Daily winner selection
- Monthly limit enforcement
- Email notifications
- Bid history tracking

### Security (Multiple files)
- Bcrypt password hashing
- JWT authentication
- Rate limiting
- Input validation
- Error handling

---

## Development Workflow

1. **Request arrives** → Express server
2. **Routing** → Matches URL pattern to route handler
3. **Middleware** → Auth, validation, rate limiting
4. **Controller** → Coordinates request handling
5. **Service** → Business logic
6. **Model** → Database interaction (Sequelize)
7. **Database** → MySQL storage
8. **Response** → Formatted and sent back

---

## Build & Deploy

### Development
```
npm install
npm run dev
```

### Production
```
npm install
npm start
```

### Docker
```
docker-compose up -d
```

---

## Quick Navigation

- **Authentication:** `src/controllers/AuthController.js`
- **Profiles:** `src/services/ProfileService.js`
- **Bidding:** `src/services/BidService.js`
- **Routes:** `src/routes/`
- **Database:** `src/config/database.js`
- **Models:** `src/models/`
- **Middleware:** `src/middleware/`
- **Utils:** `src/utils/`

---

**Last Updated:** April 5, 2024
**Project Version:** 1.0.0
**Status:** ✅ Production-Ready
