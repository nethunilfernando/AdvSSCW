# 🚀 Getting Started - Alumni Influencer Platform API

## ⚡ Quick Start (5 Minutes)

### 1. Prerequisites Check
```bash
node --version    # Should be v14+
npm --version     # Should be v6+
mysql --version   # Should be v5.7+
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment
```bash
cp .env.example .env
nano .env    # Edit with your values
```

**Minimal .env Configuration:**
```env
NODE_ENV=development
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=alumni_platform
DB_USER=root
DB_PASSWORD=password
JWT_SECRET=your-secret-key-here-change-in-production
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
UNIVERSITY_DOMAINS=iit.edu
```

### 4. Setup Database
```bash
# Create database
mysql -u root -p < DATABASE_SETUP.sql

# Verify
mysql -u root -p -e "SHOW DATABASES;"
```

### 5. Start Server
```bash
npm run dev
```

### ✅ Verify Setup
```bash
curl http://localhost:3000/health
# Should return: {"success": true, "message": "Server is running", ...}
```

---

## 📝 Next Steps

### Test API with Postman
1. Import: `Alumni-Platform-API.postman_collection.json` into Postman
2. Set `base_url` to `http://localhost:3000`
3. Try endpoints in order (Register → Verify → Login → Create Profile)

### Test with cURL
```bash
# Health check
curl http://localhost:3000/health

# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@iit.edu",
    "password": "SecurePass123!",
    "firstName": "Test",
    "lastName": "User"
  }'
```

### Explore the Code
1. Start with `src/server.js` - app initialization
2. Review `src/models/index.js` - database structure
3. Check `src/routes/` - available endpoints
4. Read `src/services/` - business logic

---

## 📚 Documentation Guide

| Document | Read For | Time |
|----------|----------|------|
| **README.md** | Project overview & features | 10 min |
| **SETUP.md** | Detailed setup instructions | 15 min |
| **API_DOCUMENTATION.md** | Complete API reference | 20 min |
| **DATABASE_SETUP.sql** | Database schema details | 10 min |
| **DEPLOYMENT.md** | Production deployment | 15 min |
| **PROJECT_SUMMARY.md** | Architecture overview | 10 min |
| **FILE_STRUCTURE.md** | Code organization | 5 min |

---

## 🔧 Common Tasks

### Start Development Server
```bash
npm run dev
```

### Run Tests (when available)
```bash
npm test
```

### Connect to Database Directly
```bash
mysql -h localhost -u root -p alumni_platform
```

### View API Health
```bash
curl http://localhost:3000/health
```

### Check Database Connection
```bash
node -e "require('./src/config/database').authenticate().then(() => console.log('✅ Database connected')).catch(e => console.log('❌ Error:', e.message))"
```

---

## ⚠️ Common Issues & Solutions

### Issue: "Port 3000 already in use"
```bash
# Find process using port
lsof -i :3000

# Kill the process
kill -9 <PID>
```

### Issue: "MySQL connection refused"
```bash
# Start MySQL
brew services start mysql        # macOS
sudo systemctl start mysql       # Linux

# Verify connection
mysql -u root -p
```

### Issue: "Module not found"
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Issue: "Email not sending"
1. Check SMTP credentials in .env
2. Verify Gmail app password (not regular password)
3. Check email logs: `tail -f /var/log/mail.log`

---

## 🎯 Feature Walkthrough

### 1. Registration & Email Verification
```bash
# Step 1: Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email": "student@iit.edu", "password": "SecurePass123!", "firstName": "John", "lastName": "Doe"}'

# Step 2: Check email for verification link
# Step 3: Verify email
curl http://localhost:3000/api/auth/verify-email/{token}
```

### 2. Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "student@iit.edu", "password": "SecurePass123!"}'

# Save the token from response
TOKEN=<jwt-token>
```

### 3. Create Profile
```bash
curl -X POST http://localhost:3000/api/profiles/ \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"biography": "AI enthusiast", "linkedinUrl": "https://linkedin.com/in/johndoe"}'
```

### 4. Place Bid
```bash
curl -X POST http://localhost:3000/api/bids/place \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"bidAmount": 100.00}'
```

### 5. Get Featured Alumnus
```bash
curl http://localhost:3000/api/bids/featured
```

---

## 🔐 Security Notes

⚠️ **Development Only:**
- Change `JWT_SECRET` in production
- Use environment variables for all secrets
- Never commit `.env` file
- Update database passwords regularly

✅ **Best Practices:**
- Use HTTPS in production
- Enable email verification
- Implement rate limiting
- Regular security audits
- Keep dependencies updated

---

## 📊 Project Statistics

- **Total Files:** 44
- **Source Files:** 27 JavaScript
- **Documentation:** 7 files
- **Endpoints:** 38
- **Database Tables:** 9
- **Cron Jobs:** 2

---

## 🆘 Need Help?

### Check Logs
```bash
# Server logs
npm run dev  # Logs printed to console

# Database logs
tail -f /var/log/mysql/error.log

# Application logs (in production)
pm2 logs
```

### Review Documentation
1. **Setup issues?** → Read SETUP.md
2. **API questions?** → Check API_DOCUMENTATION.md
3. **Database questions?** → Review DATABASE_SETUP.sql
4. **Deployment questions?** → See DEPLOYMENT.md

### Debug Mode
```bash
# Enable detailed logging
DEBUG=* npm run dev

# With specific module
DEBUG=sequelize:* npm run dev
```

---

## ✨ Pro Tips

1. **Use Postman** for testing - Import the collection
2. **Read error messages** - They're usually helpful
3. **Check .env** - Most issues are config-related
4. **Review logs** - Both app and database logs
5. **Test incrementally** - Register → Login → Profile → Bid

---

## 📱 Quick Reference

| Task | Command |
|------|---------|
| Start dev | `npm run dev` |
| Install deps | `npm install` |
| Setup .env | `cp .env.example .env` |
| Test health | `curl http://localhost:3000/health` |
| Database | `mysql -u root -p` |
| Check port | `lsof -i :3000` |

---

## 🎓 Learning Path

### Day 1
- [ ] Setup development environment
- [ ] Run API locally
- [ ] Test health endpoint
- [ ] Read README.md

### Day 2
- [ ] Register a user
- [ ] Verify email
- [ ] Login and get token
- [ ] Create profile
- [ ] Read API_DOCUMENTATION.md

### Day 3
- [ ] Place bids
- [ ] Upload profile image
- [ ] Add education/employment
- [ ] Explore database
- [ ] Review code structure

### Day 4-5
- [ ] Study the codebase
- [ ] Understand business logic
- [ ] Plan enhancements
- [ ] Setup production environment
- [ ] Prepare deployment

---

## 🚀 Ready to Deploy?

See **DEPLOYMENT.md** for:
- AWS EC2 deployment
- Heroku deployment
- Docker setup
- Production configuration
- Monitoring setup

---

## 📞 Support

- **Documentation:** See individual .md files
- **Issues:** Check error logs
- **Questions:** Review relevant documentation file
- **Deployment Help:** Check DEPLOYMENT.md

---

**Status:** ✅ Ready to Use
**Last Updated:** April 5, 2024
**Version:** 1.0.0

Happy coding! 🎉
