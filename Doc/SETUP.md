# Setup Guide - Alumni Influencer Platform API

## Prerequisites

- Node.js v14+ (recommended v18)
- MySQL 5.7+ or MySQL 8.0+
- Git
- Postman (optional, for API testing)

## Step-by-Step Setup

### 1. Install MySQL

#### macOS
```bash
brew install mysql
brew services start mysql
```

#### Linux (Ubuntu)
```bash
sudo apt-get update
sudo apt-get install mysql-server
sudo mysql_secure_installation
sudo systemctl start mysql
```

#### Windows
- Download MySQL from https://dev.mysql.com/downloads/mysql/
- Run installer and follow setup wizard

### 2. Create Database

```bash
mysql -u root -p
```

When prompted, enter your MySQL root password:

```sql
CREATE DATABASE alumni_platform CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'alumni_user'@'localhost' IDENTIFIED BY 'secure_password';
GRANT ALL PRIVILEGES ON alumni_platform.* TO 'alumni_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### 3. Project Setup

```bash
# Clone repository
git clone <repository-url>
cd alumni-influencer-platform

# Install dependencies
npm install

# Create .env file from template
cp .env.example .env
```

### 4. Configure Environment Variables

Edit `.env` file:

```env
# ===== SERVER CONFIGURATION =====
NODE_ENV=development
PORT=3000
API_BASE_URL=http://localhost:3000

# ===== DATABASE CONFIGURATION =====
DB_HOST=localhost
DB_PORT=3306
DB_NAME=alumni_platform
DB_USER=alumni_user
DB_PASSWORD=secure_password

# ===== JWT CONFIGURATION =====
JWT_SECRET=your-very-secure-jwt-secret-change-this-in-production
JWT_EXPIRY=7d
JWT_REFRESH_EXPIRY=30d

# ===== EMAIL CONFIGURATION =====
# Using Gmail
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
SMTP_FROM=noreply@alumni-platform.com
EMAIL_VERIFICATION_EXPIRY=24
PASSWORD_RESET_EXPIRY=1

# ===== SECURITY CONFIGURATION =====
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
MAX_FILE_SIZE=5242880
ALLOWED_IMAGE_TYPES=image/jpeg,image/png,image/gif,image/webp

# ===== UNIVERSITY CONFIGURATION =====
UNIVERSITY_DOMAINS=iit.edu,university.edu,college.ac.in

# ===== BIDDING CONFIGURATION =====
MONTHLY_BID_LIMIT=3
MIDNIGHT_CRON=0 0 * * *

# ===== CORS CONFIGURATION =====
CORS_ORIGIN=http://localhost:3000,http://localhost:3001,http://localhost:5173
```

### 5. Email Configuration (Gmail)

1. Go to https://myaccount.google.com/security
2. Enable 2-Step Verification
3. Go to https://myaccount.google.com/apppasswords
4. Select "Mail" and "Windows Computer" (or your OS)
5. Google will generate 16-character password
6. Copy this to `SMTP_PASSWORD` in `.env`

**Note**: The password in `.env` won't contain spaces, but if generated with spaces, remove them.

### 6. Start Development Server

```bash
npm run dev
```

You should see:
```
🚀 Server running on port 3000
📡 Environment: development
```

### 7. Verify Setup

Open browser and visit:
```
http://localhost:3000/health
```

Expected response:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-04-05T12:00:00.000Z"
}
```

## Testing the API

### Using cURL

#### 1. Register a User
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@iit.edu",
    "password": "SecurePass123!",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

Expected: Check your email for verification link

#### 2. Verify Email
Click the link in your email or use:
```bash
# Extract token from email and use in URL
curl http://localhost:3000/api/auth/verify-email/{token}
```

#### 3. Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@iit.edu",
    "password": "SecurePass123!"
  }'
```

Save the `token` from response - you'll use it for authenticated requests.

#### 4. Create Profile
```bash
curl -X POST http://localhost:3000/api/profiles/ \
  -H "Authorization: Bearer {YOUR_TOKEN}" \
  -H "Content-Type: application/json" \
  -d '{
    "biography": "Alumni with passion for tech",
    "linkedinUrl": "https://linkedin.com/in/johndoe"
  }'
```

#### 5. Place a Bid
```bash
curl -X POST http://localhost:3000/api/bids/place \
  -H "Authorization: Bearer {YOUR_TOKEN}" \
  -H "Content-Type: application/json" \
  -d '{"bidAmount": 100.00}'
```

## Using Postman

1. Import the included Postman collection: `Alumni-Platform.postman_collection.json`
2. Create an environment with variables:
   - `base_url`: http://localhost:3000
   - `token`: (will be set after login)
   - `userId`: (will be set after registration)

## Database Verification

Connect to database and verify tables:
```bash
mysql -u alumni_user -p alumni_platform
```

```sql
SHOW TABLES;
DESCRIBE users;
DESCRIBE profiles;
DESCRIBE bids;
```

## Common Issues & Solutions

### Error: "connect ECONNREFUSED 127.0.0.1:3306"
**Solution**: MySQL is not running
```bash
# macOS
brew services start mysql

# Linux
sudo systemctl start mysql
```

### Error: "ER_ACCESS_DENIED_FOR_USER"
**Solution**: Wrong MySQL credentials. Update `.env` with correct user/password

### Error: "ER_BAD_DB_ERROR"
**Solution**: Database doesn't exist. Run database creation SQL commands again

### Email not sending
**Solution**: 
- Verify Gmail app password (16 characters)
- Check SMTP settings
- Ensure 2-Factor Authentication is enabled
- Check spam folder

### Port 3000 already in use
**Solution**: Change PORT in `.env` or kill the process:
```bash
# macOS/Linux
lsof -ti:3000 | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

## Production Deployment

### 1. Environment Setup
```bash
NODE_ENV=production
PORT=8080
JWT_SECRET=<generate-strong-secret>
```

### 2. Database
- Use managed MySQL (AWS RDS, DigitalOcean, etc.)
- Enable SSL connections
- Set strong password
- Configure backups

### 3. Email Service
Use production email service (SendGrid, AWS SES, etc.)

### 4. Deploy Options

#### Using Heroku
```bash
git push heroku main
```

#### Using AWS EC2
```bash
# SSH into instance
ssh -i key.pem ubuntu@instance-ip

# Install Node and MySQL
# Copy code and .env
# Start with PM2
pm2 start src/server.js --name "alumni-api"
```

#### Using Docker
```bash
docker build -t alumni-api .
docker run -p 3000:3000 --env-file .env alumni-api
```

## Performance Optimization

### Database Indexing
Already configured for:
- User email (unique)
- Email verification status
- Bid date and user
- API token

### Caching (Future)
```bash
npm install redis
# Implement Redis caching for profiles
```

### Database Connection Pooling
Already configured in `database.js`:
```javascript
pool: {
  max: 5,
  min: 0,
  acquire: 30000,
  idle: 10000,
}
```

## Monitoring

### Logs
```bash
# View logs
tail -f app.log

# With PM2
pm2 logs
```

### Health Check
```bash
curl http://localhost:3000/health
```

## Backup & Recovery

### Database Backup
```bash
mysqldump -u alumni_user -p alumni_platform > backup.sql
```

### Database Restore
```bash
mysql -u alumni_user -p alumni_platform < backup.sql
```

## Next Steps

1. ✅ Complete setup
2. 📝 Read API Documentation (README.md)
3. 🧪 Test endpoints using Postman
4. 🔧 Customize for your needs
5. 🚀 Deploy to production

## Support Resources

- Node.js: https://nodejs.org/docs/
- Express.js: https://expressjs.com/
- Sequelize: https://sequelize.org/
- MySQL: https://dev.mysql.com/doc/

## Quick Reference Commands

```bash
# Start development server
npm run dev

# Start production server
npm start

# Lint code
npm run lint

# Run tests
npm test

# View environment config
cat .env

# Restart MySQL (macOS)
brew services restart mysql

# Check database
mysql -u root -p

# View running processes on port 3000
lsof -i :3000
```

Happy coding! 🚀
