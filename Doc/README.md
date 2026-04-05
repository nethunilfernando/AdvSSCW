# Alumni Influencer Platform API

A production-ready, secure RESTful API for an Educational Alumni Influencer Platform with a blind bidding system for daily "Alumni of the Day" selection.

## 🌟 Features

### 🔐 Authentication & Security
- **Email-based Registration**: Only university domain emails allowed
- **Strong Password Validation**: Minimum 8 characters, uppercase, number, special character
- **Email Verification**: Secure token-based verification with expiry
- **JWT Authentication**: Secure token-based authentication
- **Password Reset**: Token-based password reset via email
- **Rate Limiting**: Protects against brute force attacks
- **Helmet.js**: Comprehensive security headers
- **CORS Protection**: Configurable cross-origin requests

### 👤 Profile Management
- **Personal Information**: Biography, LinkedIn profile
- **Education**: Multiple degrees with university URLs and completion dates
- **Certifications**: Track professional certifications
- **Licenses**: Industry licenses and credentials
- **Short Courses**: Additional courses and training
- **Employment History**: Complete career timeline
- **Profile Image Upload**: Secure file upload handling

### 💰 Blind Bidding System
- **Blind Bidding**: Users cannot see highest bid
- **Daily Cycle**: Automatic winner selection at midnight
- **Sponsorship Balance**: Bid using account balance
- **Update Bids**: Only allow increasing bid amounts
- **Monthly Limits**: Maximum 3 wins per month (4th allowed with special event participation)
- **Email Notifications**: Win/lose status sent to bidders
- **Bid History**: Track all bids and results

### 🔑 API Management
- **API Key Generation**: Secure token generation for external clients
- **Token Usage Tracking**: Monitor endpoint and token usage
- **Token Revocation**: Disable compromised tokens
- **Usage Statistics**: Detailed usage analytics

### 📡 Public API Endpoints
- **Featured Alumnus**: Get today's featured alumni
- **Alumni Profiles**: Search and filter alumni profiles

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL with Sequelize ORM
- **Authentication**: JWT + Bcrypt
- **Security**: Helmet.js, CORS, Express-validator
- **Task Scheduling**: node-cron
- **File Upload**: Multer
- **Email**: Nodemailer

## 📋 Prerequisites

- Node.js (v14+)
- MySQL (v5.7+)
- npm or yarn

## 🚀 Installation & Setup

### 1. Clone and Install

```bash
git clone <repo-url>
cd alumni-influencer-platform
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# Server
NODE_ENV=development
PORT=3000
API_BASE_URL=http://localhost:3000

# Database
DB_HOST=localhost
DB_PORT=3306
DB_NAME=alumni_platform
DB_USER=root
DB_PASSWORD=password

# JWT
JWT_SECRET=your-secure-secret-key
JWT_EXPIRY=7d
JWT_REFRESH_EXPIRY=30d

# Email (Gmail example)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
SMTP_FROM=noreply@alumni-platform.com

# University domains
UNIVERSITY_DOMAINS=iit.edu,university.edu,college.ac.in

# Bidding
MONTHLY_BID_LIMIT=3
MIDNIGHT_CRON=0 0 * * *
```

### 3. Create Database

```bash
mysql -u root -p
CREATE DATABASE alumni_platform;
EXIT;
```

### 4. Start Server

```bash
# Development with auto-reload
npm run dev

# Production
npm start
```

Server will run on `http://localhost:3000`

## 📊 Database Schema

### Users Table
- `id` (UUID, PK)
- `email` (String, unique)
- `passwordHash` (String)
- `firstName`, `lastName` (String)
- `isEmailVerified` (Boolean)
- `emailVerificationToken` (String)
- `emailVerificationTokenExpiry` (DateTime)
- `passwordResetToken` (String)
- `passwordResetTokenExpiry` (DateTime)
- `sponsorshipBalance` (Decimal)
- `lastLoginAt` (DateTime)
- `isActive` (Boolean)
- `createdAt`, `updatedAt` (Timestamps)

### Profiles Table
- `id` (UUID, PK)
- `userId` (UUID, FK)
- `biography` (Text)
- `linkedinUrl` (String)
- `profileImageUrl` (String)
- `profileImageKey` (String)
- `totalBidsWon` (Integer)
- `bidsWonThisMonth` (Integer)
- `hasSpecialEventParticipation` (Boolean)
- `createdAt`, `updatedAt` (Timestamps)

### Degrees Table
- `id` (UUID, PK)
- `profileId` (UUID, FK)
- `title` (String)
- `universityUrl` (String)
- `completionDate` (DateTime)
- `createdAt`, `updatedAt` (Timestamps)

### Certifications Table
- Similar structure to Degrees
- `courseUrl` instead of `universityUrl`

### Licenses Table
- Similar structure to Degrees
- `issuerUrl` instead of `universityUrl`

### ShortCourses Table
- Similar structure to Certifications

### EmploymentHistory Table
- `id` (UUID, PK)
- `profileId` (UUID, FK)
- `company` (String)
- `position` (String)
- `startDate` (DateTime)
- `endDate` (DateTime, nullable)
- `isCurrentPosition` (Boolean)
- `createdAt`, `updatedAt` (Timestamps)

### Bids Table
- `id` (UUID, PK)
- `userId` (UUID, FK)
- `bidAmount` (Decimal)
- `bidDate` (Date)
- `bidStatus` (Enum: pending, won, lost)
- `bidRound` (Integer)
- `createdAt`, `updatedAt` (Timestamps)

### APITokens Table
- `id` (UUID, PK)
- `userId` (UUID, FK)
- `token` (String, unique)
- `name` (String)
- `lastUsedAt` (DateTime)
- `revokedAt` (DateTime)
- `expiresAt` (DateTime)
- `createdAt`, `updatedAt` (Timestamps)

## 📚 API Endpoints

### Authentication

#### Register
```bash
POST /api/auth/register
Content-Type: application/json

{
  "email": "student@university.edu",
  "password": "SecurePass123!",
  "firstName": "John",
  "lastName": "Doe"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Registration successful. Please check your email for verification link",
  "data": {
    "id": "uuid",
    "email": "student@university.edu",
    "firstName": "John",
    "lastName": "Doe"
  }
}
```

#### Verify Email
```bash
GET /api/auth/verify-email/{token}
```

#### Login
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "student@university.edu",
  "password": "SecurePass123!"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "uuid",
      "email": "student@university.edu",
      "firstName": "John",
      "lastName": "Doe"
    },
    "token": "eyJhbGc...",
    "refreshToken": "eyJhbGc..."
  }
}
```

#### Forgot Password
```bash
POST /api/auth/forgot-password
Content-Type: application/json

{
  "email": "student@university.edu"
}
```

#### Reset Password
```bash
POST /api/auth/reset-password/{token}
Content-Type: application/json

{
  "newPassword": "NewSecurePass123!"
}
```

### Profile Management

#### Create Profile
```bash
POST /api/profiles/
Authorization: Bearer {token}
Content-Type: application/json

{
  "biography": "Alumni with 5 years experience...",
  "linkedinUrl": "https://linkedin.com/in/johndoe"
}
```

#### Get Profile
```bash
GET /api/profiles/{userId}
```

#### Update Profile
```bash
PUT /api/profiles/
Authorization: Bearer {token}
Content-Type: application/json

{
  "biography": "Updated biography...",
  "linkedinUrl": "https://linkedin.com/in/johndoe"
}
```

#### Upload Profile Image
```bash
POST /api/profiles/upload-image
Authorization: Bearer {token}
Content-Type: multipart/form-data

{
  "profileImage": <file>
}
```

### Degrees

#### Add Degree
```bash
POST /api/profiles/degrees
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Bachelor of Engineering",
  "universityUrl": "https://university.edu",
  "completionDate": "2022-05-15"
}
```

#### Get Degrees
```bash
GET /api/profiles/{userId}/degrees
```

#### Update Degree
```bash
PUT /api/profiles/degrees/{degreeId}
Authorization: Bearer {token}
```

#### Delete Degree
```bash
DELETE /api/profiles/degrees/{degreeId}
Authorization: Bearer {token}
```

### Certifications, Licenses, Short Courses
Similar endpoints following RESTful patterns.

### Employment History

#### Add Employment
```bash
POST /api/profiles/employment
Authorization: Bearer {token}
Content-Type: application/json

{
  "company": "Tech Company",
  "position": "Senior Engineer",
  "startDate": "2020-01-15",
  "endDate": "2023-12-31",
  "isCurrentPosition": false
}
```

### Bidding

#### Place Bid
```bash
POST /api/bids/place
Authorization: Bearer {token}
Content-Type: application/json

{
  "bidAmount": 100.00
}
```

#### Get Bid History
```bash
GET /api/bids/history/{userId}
```

#### Get Today's Bids
```bash
GET /api/bids/today
Authorization: Bearer {token}
```

#### Get Featured Alumnus (Public)
```bash
GET /api/bids/featured
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "student@university.edu",
      "firstName": "John",
      "lastName": "Doe"
    },
    "Profile": {
      "biography": "...",
      "linkedinUrl": "...",
      "profileImageUrl": "...",
      "totalBidsWon": 5
    },
    "bidAmount": 150.00
  }
}
```

### API Token Management

#### Generate Token
```bash
POST /api/tokens/generate
Authorization: Bearer {token}
Content-Type: application/json

{
  "tokenName": "Mobile App API Key"
}
```

#### List Tokens
```bash
GET /api/tokens/list
Authorization: Bearer {token}
```

#### Revoke Token
```bash
POST /api/tokens/revoke/{tokenId}
Authorization: Bearer {token}
```

#### Get Usage Stats
```bash
GET /api/tokens/stats
Authorization: Bearer {token}
```

## 🔒 Security Features

### Input Validation
- Email format validation
- URL validation for profile links
- Strong password requirements
- SQL injection prevention via ORM
- XSS prevention via input sanitization

### Password Security
- Bcryptjs hashing (10 salt rounds)
- Secure token generation (32 bytes)
- Password reset tokens are single-use
- Email verification tokens are single-use

### API Security
- JWT tokens with expiry
- Rate limiting on sensitive endpoints
- CORS protection
- Helmet.js security headers
- API key management and revocation

### Data Protection
- UUID primary keys (not predictable)
- Prepared statements via Sequelize
- Secure session handling
- Encrypted password storage

## 🔄 Bidding Logic

### Daily Cycle
1. **During Day**: Users place bids with daily limit
2. **Midnight**: Cron job selects highest bidder
3. **Winner Notification**: Email sent to winner
4. **Loser Notification**: Email sent to others

### Monthly Limits
- Users can win max 3 times per month
- 4th win allowed if `hasSpecialEventParticipation` is true
- Resets on 1st of every month

### Bid Updates
- Only increasing bids allowed
- One bid per user per day
- Bids deduct from sponsorship balance (pending implementation)

## 🌐 CORS Configuration

By default, CORS is enabled for origins specified in `CORS_ORIGIN` environment variable:

```env
CORS_ORIGIN=http://localhost:3000,http://localhost:3001
```

## 📧 Email Configuration

### Gmail Setup
1. Enable 2-Factor Authentication
2. Generate App Password: https://myaccount.google.com/apppasswords
3. Add to `.env`:
```env
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-16-char-app-password
```

## 🧪 Testing API

### Using cURL
```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@iit.edu",
    "password": "SecurePass123!",
    "firstName": "John",
    "lastName": "Doe"
  }'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@iit.edu",
    "password": "SecurePass123!"
  }'

# Place bid
curl -X POST http://localhost:3000/api/bids/place \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"bidAmount": 100.00}'
```

### Using Postman
1. Import the API collection
2. Set `{{base_url}}` to `http://localhost:3000`
3. Set `{{token}}` to the JWT token from login
4. Test each endpoint

## 📁 Project Structure

```
alumni-influencer-platform/
├── src/
│   ├── config/
│   │   ├── database.js
│   │   └── email.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Profile.js
│   │   ├── Degree.js
│   │   ├── Certification.js
│   │   ├── License.js
│   │   ├── ShortCourse.js
│   │   ├── EmploymentHistory.js
│   │   ├── Bid.js
│   │   ├── APIToken.js
│   │   └── index.js
│   ├── services/
│   │   ├── AuthService.js
│   │   ├── ProfileService.js
│   │   ├── BidService.js
│   │   └── APITokenService.js
│   ├── controllers/
│   │   ├── AuthController.js
│   │   ├── ProfileController.js
│   │   ├── BidController.js
│   │   └── APITokenController.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── profile.js
│   │   ├── bid.js
│   │   └── apiToken.js
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── errorHandler.js
│   │   ├── rateLimiter.js
│   │   └── fileUpload.js
│   ├── utils/
│   │   ├── errors.js
│   │   ├── validation.js
│   │   ├── jwt.js
│   │   └── crypto.js
│   ├── cron/
│   │   ├── bidWinnerCron.js
│   │   └── monthlyResetCron.js
│   └── server.js
├── uploads/
├── migrations/
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 🔄 Deployment

### Production Checklist
- [ ] Update all environment variables
- [ ] Use strong JWT secret
- [ ] Configure production database
- [ ] Set `NODE_ENV=production`
- [ ] Enable HTTPS
- [ ] Configure proper CORS origins
- [ ] Set up email service properly
- [ ] Enable error logging
- [ ] Configure database backups
- [ ] Monitor application logs

### Docker Deployment
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY src ./src

EXPOSE 3000

CMD ["node", "src/server.js"]
```

## 🐛 Troubleshooting

### Email Not Sending
- Verify SMTP credentials
- Check if 2FA is enabled (Gmail)
- Ensure app password is correct
- Check email address is valid

### Database Connection Failed
- Verify MySQL is running
- Check DB credentials
- Ensure database exists
- Verify network connectivity

### Authentication Issues
- Verify JWT secret is consistent
- Check token expiry
- Ensure email is verified
- Check CORS configuration

## 📝 License

MIT License - See LICENSE file

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Submit a pull request

## 📞 Support

For issues or questions, please open an issue on the repository.
