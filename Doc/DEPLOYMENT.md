# Deployment Guide - Alumni Influencer Platform API

## Table of Contents
1. [Pre-deployment Checklist](#pre-deployment-checklist)
2. [Environment Configuration](#environment-configuration)
3. [Deployment Options](#deployment-options)
4. [Monitoring & Logging](#monitoring--logging)
5. [Security Hardening](#security-hardening)
6. [Troubleshooting](#troubleshooting)

---

## Pre-deployment Checklist

- [ ] All environment variables configured
- [ ] JWT secret is strong (minimum 32 characters)
- [ ] Database backup strategy in place
- [ ] Email service credentials verified
- [ ] HTTPS certificate obtained
- [ ] CORS origins whitelisted
- [ ] Rate limiting configured
- [ ] Logging system setup
- [ ] Error monitoring configured
- [ ] Database indexes created
- [ ] Load testing completed
- [ ] API documentation updated

---

## Environment Configuration

### Production .env Template

```env
# SERVER
NODE_ENV=production
PORT=8080
API_BASE_URL=https://api.alumni-platform.com

# DATABASE
DB_HOST=db.alumni-platform.com
DB_PORT=3306
DB_NAME=alumni_platform
DB_USER=alumni_prod_user
DB_PASSWORD=<generate-strong-password>

# JWT
JWT_SECRET=<generate-min-32-chars-secret>
JWT_EXPIRY=7d
JWT_REFRESH_EXPIRY=30d

# EMAIL (Production Service)
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASSWORD=<sendgrid-api-key>
SMTP_FROM=noreply@alumni-platform.com
EMAIL_VERIFICATION_EXPIRY=24
PASSWORD_RESET_EXPIRY=1

# SECURITY
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
MAX_FILE_SIZE=5242880
ALLOWED_IMAGE_TYPES=image/jpeg,image/png,image/gif,image/webp

# UNIVERSITY
UNIVERSITY_DOMAINS=iit.edu,university.edu

# BIDDING
MONTHLY_BID_LIMIT=3
MIDNIGHT_CRON=0 0 * * *

# CORS
CORS_ORIGIN=https://alumni-platform.com,https://www.alumni-platform.com

# LOGGING
LOG_LEVEL=error
LOG_FILE=/var/log/alumni-api/app.log
```

### Generate Strong Secrets

```bash
# Generate JWT secret
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Generate API keys
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

---

## Deployment Options

### Option 1: Self-Hosted (AWS EC2)

#### 1. Launch EC2 Instance
```bash
# Requirements: Ubuntu 20.04 LTS, t3.medium or larger
# Security Group: Open ports 80, 443, 22 (SSH)
```

#### 2. SSH into Instance
```bash
ssh -i your-key.pem ubuntu@your-instance-ip
```

#### 3. Install Dependencies
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install MySQL client
sudo apt install -y mysql-client-core-8.0

# Install Nginx (reverse proxy)
sudo apt install -y nginx

# Install PM2 (process manager)
sudo npm install -g pm2

# Install Git
sudo apt install -y git
```

#### 4. Clone Repository
```bash
cd /opt
git clone https://github.com/your-org/alumni-api.git
cd alumni-api
npm install --production
```

#### 5. Configure Environment
```bash
nano .env
# Paste production .env content
```

#### 6. Setup Nginx Reverse Proxy
```bash
sudo nano /etc/nginx/sites-available/alumni-api
```

```nginx
upstream alumni_api {
  server 127.0.0.1:3000;
  keepalive 64;
}

server {
  listen 80;
  listen [::]:80;
  server_name api.alumni-platform.com;
  
  # Redirect to HTTPS
  return 301 https://$server_name$request_uri;
}

server {
  listen 443 ssl http2;
  listen [::]:443 ssl http2;
  server_name api.alumni-platform.com;
  
  # SSL Configuration (Let's Encrypt)
  ssl_certificate /etc/letsencrypt/live/alumni-platform.com/fullchain.pem;
  ssl_certificate_key /etc/letsencrypt/live/alumni-platform.com/privkey.pem;
  ssl_protocols TLSv1.2 TLSv1.3;
  ssl_ciphers HIGH:!aNULL:!MD5;
  ssl_prefer_server_ciphers on;
  
  # Security headers
  add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
  add_header X-Content-Type-Options "nosniff" always;
  add_header X-Frame-Options "DENY" always;
  add_header X-XSS-Protection "1; mode=block" always;
  
  # Rate limiting
  limit_req_zone $binary_remote_addr zone=api:10m rate=100r/m;
  limit_req zone=api burst=20 nodelay;
  
  location / {
    proxy_pass http://alumni_api;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_cache_bypass $http_upgrade;
    
    # Timeouts
    proxy_connect_timeout 60s;
    proxy_send_timeout 60s;
    proxy_read_timeout 60s;
  }
  
  # Static files
  location /uploads {
    alias /opt/alumni-api/uploads;
    expires 30d;
  }
}
```

#### 7. Enable Site and SSL
```bash
sudo ln -s /etc/nginx/sites-available/alumni-api /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx

# Install SSL certificate (Let's Encrypt)
sudo apt install -y certbot python3-certbot-nginx
sudo certbot certonly --nginx -d api.alumni-platform.com
```

#### 8. Start Application with PM2
```bash
cd /opt/alumni-api

# Start application
pm2 start src/server.js --name "alumni-api" --env production

# Setup auto-restart on reboot
pm2 startup
pm2 save

# View logs
pm2 logs alumni-api

# Monitor
pm2 monit
```

#### 9. Setup Database Backup
```bash
# Create backup script
sudo nano /usr/local/bin/backup-alumni-db.sh
```

```bash
#!/bin/bash

DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/backups/alumni-db"
DB_NAME="alumni_platform"
DB_USER="alumni_prod_user"

mkdir -p $BACKUP_DIR

mysqldump -h $DB_HOST -u $DB_USER -p$DB_PASSWORD $DB_NAME | gzip > "$BACKUP_DIR/backup_$DATE.sql.gz"

# Keep only last 30 days
find $BACKUP_DIR -type f -mtime +30 -delete

echo "Backup completed: $BACKUP_DIR/backup_$DATE.sql.gz"
```

```bash
# Schedule daily backups
sudo crontab -e
# Add: 0 2 * * * /usr/local/bin/backup-alumni-db.sh
```

---

### Option 2: Heroku Deployment

#### 1. Setup Heroku CLI
```bash
curl https://cli.heroku.com/install.sh | sh
heroku login
```

#### 2. Create Heroku App
```bash
heroku create alumni-api
```

#### 3. Add MySQL Add-on
```bash
heroku addons:create cleardb:ignite
```

#### 4. Configure Environment
```bash
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=<strong-secret>
heroku config:set SMTP_HOST=smtp.sendgrid.net
heroku config:set SMTP_USER=apikey
heroku config:set SMTP_PASSWORD=<sendgrid-key>
```

#### 5. Deploy
```bash
git push heroku main
```

#### 6. View Logs
```bash
heroku logs --tail
```

---

### Option 3: Docker & Docker Compose

#### 1. Create Dockerfile
```dockerfile
FROM node:18-alpine

WORKDIR /app

# Install dumb-init for proper signal handling
RUN apk add --no-cache dumb-init

COPY package*.json ./
RUN npm install --production

COPY src ./src

EXPOSE 3000

# Use dumb-init to handle signals
ENTRYPOINT ["dumb-init", "--"]
CMD ["node", "src/server.js"]
```

#### 2. Create docker-compose.yml
```yaml
version: '3.8'

services:
  api:
    build: .
    ports:
      - "3000:3000"
    environment:
      NODE_ENV: production
      DB_HOST: db
      DB_NAME: alumni_platform
      DB_USER: alumni_user
      DB_PASSWORD: ${DB_PASSWORD}
      JWT_SECRET: ${JWT_SECRET}
    depends_on:
      - db
    restart: unless-stopped
    networks:
      - alumni-network
    volumes:
      - ./uploads:/app/uploads

  db:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: ${MYSQL_ROOT_PASSWORD}
      MYSQL_DATABASE: alumni_platform
      MYSQL_USER: alumni_user
      MYSQL_PASSWORD: ${DB_PASSWORD}
    ports:
      - "3306:3306"
    restart: unless-stopped
    networks:
      - alumni-network
    volumes:
      - db-data:/var/lib/mysql
      - ./DATABASE_SETUP.sql:/docker-entrypoint-initdb.d/init.sql

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
      - ./ssl:/etc/nginx/ssl:ro
    depends_on:
      - api
    restart: unless-stopped
    networks:
      - alumni-network

volumes:
  db-data:

networks:
  alumni-network:
    driver: bridge
```

#### 3. Deploy
```bash
docker-compose up -d
```

---

## Monitoring & Logging

### Setup Winston Logger (Optional Enhancement)

```bash
npm install winston
```

### Application Monitoring

#### Using PM2 Plus
```bash
pm2 plus
```

#### CloudWatch (AWS)
```bash
npm install winston-cloudwatch
```

### Database Monitoring

```bash
# Connect to MySQL
mysql -h $DB_HOST -u $DB_USER -p

# Check slow queries
SHOW VARIABLES LIKE 'slow_query_log';
SET GLOBAL slow_query_log = 'ON';
SET GLOBAL long_query_time = 2;
```

---

## Security Hardening

### 1. Database Security
```sql
-- Create separate user for API
CREATE USER 'alumni_api'@'localhost' IDENTIFIED BY 'strong_password';
GRANT SELECT, INSERT, UPDATE, DELETE ON alumni_platform.* TO 'alumni_api'@'localhost';
FLUSH PRIVILEGES;

-- Enable slow query log
SET GLOBAL slow_query_log = 'ON';
SET GLOBAL slow_query_log_file = '/var/log/mysql/slow.log';
SET GLOBAL long_query_time = 2;
```

### 2. SSL/TLS Configuration
```bash
# Test SSL
curl -I https://api.alumni-platform.com

# Check certificate
openssl s_client -connect api.alumni-platform.com:443
```

### 3. Firewall Setup (UFW)
```bash
sudo ufw allow 22/tcp    # SSH
sudo ufw allow 80/tcp    # HTTP
sudo ufw allow 443/tcp   # HTTPS
sudo ufw enable
```

### 4. API Key Rotation
```bash
# Periodic API key regeneration
# Implement in application:
- Generate new key
- Update in database
- Notify clients
- Deprecate old key after grace period
```

---

## Troubleshooting

### Issue: Database Connection Failed

**Symptoms:** 
```
ER_ACCESS_DENIED_FOR_USER
PROTOCOL_CONNECTION_LOST
```

**Solutions:**
```bash
# Check MySQL status
sudo systemctl status mysql

# Verify credentials
mysql -h $DB_HOST -u $DB_USER -p$DB_PASSWORD -e "SELECT 1"

# Check connection from app
telnet $DB_HOST 3306

# Review logs
sudo tail -f /var/log/mysql/error.log
```

### Issue: High Memory Usage

**Symptoms:** Process uses >200MB memory

**Solutions:**
```bash
# Monitor memory
pm2 monit

# Check for memory leaks
node --inspect src/server.js

# Increase Node heap size
NODE_OPTIONS="--max-old-space-size=2048" node src/server.js
```

### Issue: Email Not Sending

**Symptoms:** Users not receiving emails

**Solutions:**
```bash
# Test SMTP connection
telnet $SMTP_HOST $SMTP_PORT

# Check email logs
tail -f /var/log/mail.log

# Verify credentials
curl -X POST $SMTP_HOST -u $SMTP_USER:$SMTP_PASSWORD

# Check spam folder
# Whitelist sender domain in email provider
```

### Issue: High Database Load

**Solutions:**
```sql
-- Check running queries
SHOW PROCESSLIST;

-- Optimize slow queries
ANALYZE TABLE users;
ANALYZE TABLE bids;
ANALYZE TABLE profiles;

-- Check indexes
SHOW INDEX FROM users;
SHOW INDEX FROM bids;

-- Enable query cache
SET GLOBAL query_cache_type = 'ON';
SET GLOBAL query_cache_size = 67108864;
```

### Issue: Rate Limiting Not Working

**Check configuration:**
```bash
# Verify rate limiter env vars
echo $RATE_LIMIT_WINDOW_MS
echo $RATE_LIMIT_MAX_REQUESTS

# Test rate limit
for i in {1..150}; do curl http://api.alumni-platform.com/health; done
```

---

## Performance Optimization

### Database Optimization
```sql
-- Add composite indexes for common queries
CREATE INDEX idx_bids_date_status ON bids(bid_date DESC, bid_status);
CREATE INDEX idx_user_email_verified ON users(email, is_email_verified);

-- Enable innodb_buffer_pool tuning
SET GLOBAL innodb_buffer_pool_size = 1073741824; -- 1GB
```

### Application Optimization
```bash
# Enable compression
# In nginx.conf:
gzip on;
gzip_comp_level 6;
gzip_types text/plain application/json;

# Enable caching
# In production .env:
REDIS_URL=redis://localhost:6379
```

### Load Testing
```bash
# Using Apache Bench
ab -n 1000 -c 100 https://api.alumni-platform.com/health

# Using Artillery
npm install -g artillery
artillery run load-test.yml
```

---

## Rollback Procedure

### Database Rollback
```bash
# Restore from backup
mysql -h $DB_HOST -u $DB_USER -p$DB_PASSWORD < backup_20240405.sql
```

### Application Rollback
```bash
# With PM2
pm2 restart alumni-api

# With Git
git revert <commit-hash>
git push origin main
```

---

## Monitoring Checklist (Daily)

- [ ] Application running: `pm2 status`
- [ ] Database connectivity: `mysql -e "SELECT 1"`
- [ ] API health: `curl /health`
- [ ] Error rate < 1%
- [ ] Response time < 500ms
- [ ] No memory leaks
- [ ] Database size stable
- [ ] SSL certificate valid: `curl -I`

---

## Contact & Support

- **Technical Issues**: admin@alumni-platform.com
- **Emergency**: escalation@alumni-platform.com
- **Documentation**: https://docs.alumni-platform.com

---

**Last Updated:** April 5, 2024
**Version:** 1.0.0
