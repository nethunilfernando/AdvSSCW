# 📋 API Testing - Quick Reference for Postman

## ✅ Server Status
**URL**: `http://localhost:4000`  
**Status**: 🟢 Running  
**Database**: 📊 In-Memory Demo Mode

---

## 🧪 COMPLETE TEST SEQUENCE

### **1️⃣ REGISTER USER**

**Endpoint**: `POST /api/auth/register`

**Request Body**:
```json
{
  "email": "john.doe@university.edu",
  "password": "SecurePass123!",
  "firstName": "John",
  "lastName": "Doe"
}
```

**Expected Response (201)**:
```json
{
  "success": true,
  "message": "Registration successful. Please check your email for verification link",
  "data": {
    "userId": "122f8d29-1fc9-4d6e-996c-b7b4f69a79a4",
    "email": "john.doe@university.edu",
    "firstName": "John",
    "lastName": "Doe"
  }
}
```

**✅ Test Status**: WORKING ✓

---

### **2️⃣ VERIFY EMAIL**

**Endpoint**: `GET /api/auth/verify-email/:token`

**Note**: In demo mode, use any token. In production, get it from email.

**Example URL**:
```
http://localhost:4000/api/auth/verify-email/any-token-here
```

**Expected Response (200)**:
```json
{
  "success": true,
  "message": "Email verified successfully",
  "data": {
    "email": "john.doe@university.edu",
    "isVerified": true
  }
}
```

---

### **3️⃣ LOGIN**

**Endpoint**: `POST /api/auth/login`

**Request Body**:
```json
{
  "email": "john.doe@university.edu",
  "password": "SecurePass123!"
}
```

**Expected Response (200)**:
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "userId": "122f8d29-1fc9-4d6e-996c-b7b4f69a79a4",
    "email": "john.doe@university.edu",
    "firstName": "John",
    "lastName": "Doe",
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresIn": "7d"
  }
}
```

**⚠️ Important**: Copy the `accessToken` - you'll need it for the next requests!

---

### **4️⃣ CREATE PROFILE**

**Endpoint**: `POST /api/profiles/`

**Headers**:
```
Authorization: Bearer <accessToken from step 3>
Content-Type: application/json
```

**Request Body**:
```json
{
  "biography": "Passionate software engineer with 5 years of experience in full-stack development",
  "linkedinUrl": "https://linkedin.com/in/johndoe"
}
```

**Expected Response (201)**:
```json
{
  "success": true,
  "message": "Profile created successfully",
  "data": {
    "profileId": "profile-uuid",
    "userId": "122f8d29-1fc9-4d6e-996c-b7b4f69a79a4",
    "biography": "Passionate software engineer with 5 years of experience in full-stack development",
    "linkedinUrl": "https://linkedin.com/in/johndoe",
    "totalBidsWon": 0,
    "bidsWonThisMonth": 0
  }
}
```

---

### **5️⃣ GET PROFILE**

**Endpoint**: `GET /api/profiles/:userId`

**Example URL**:
```
http://localhost:4000/api/profiles/122f8d29-1fc9-4d6e-996c-b7b4f69a79a4
```

**Expected Response (200)**:
```json
{
  "success": true,
  "data": {
    "profile": {
      "profileId": "profile-uuid",
      "userId": "122f8d29-1fc9-4d6e-996c-b7b4f69a79a4",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john.doe@university.edu",
      "biography": "Passionate software engineer with 5 years of experience in full-stack development",
      "linkedinUrl": "https://linkedin.com/in/johndoe",
      "totalBidsWon": 0,
      "bidsWonThisMonth": 0
    }
  }
}
```

---

### **6️⃣ ADD DEGREE**

**Endpoint**: `POST /api/profiles/degrees`

**Headers**:
```
Authorization: Bearer <accessToken>
Content-Type: application/json
```

**Request Body**:
```json
{
  "title": "Bachelor of Science in Computer Science",
  "universityUrl": "https://www.oxford.ac.uk",
  "completionDate": "2020-06-15"
}
```

**Expected Response (201)**:
```json
{
  "success": true,
  "message": "Degree added successfully",
  "data": {
    "degreeId": "degree-uuid",
    "title": "Bachelor of Science in Computer Science",
    "universityUrl": "https://www.oxford.ac.uk",
    "completionDate": "2020-06-15"
  }
}
```

---

### **7️⃣ GET ALL DEGREES**

**Endpoint**: `GET /api/profiles/degrees`

**Headers**:
```
Authorization: Bearer <accessToken>
```

**Expected Response (200)**:
```json
{
  "success": true,
  "data": {
    "degrees": [
      {
        "degreeId": "degree-uuid",
        "title": "Bachelor of Science in Computer Science",
        "universityUrl": "https://www.oxford.ac.uk",
        "completionDate": "2020-06-15"
      }
    ]
  }
}
```

---

### **8️⃣ ADD CERTIFICATION**

**Endpoint**: `POST /api/profiles/certifications`

**Headers**:
```
Authorization: Bearer <accessToken>
Content-Type: application/json
```

**Request Body**:
```json
{
  "title": "AWS Solutions Architect Associate",
  "courseUrl": "https://aws.amazon.com/certification/solutions-architect-associate",
  "completionDate": "2023-03-20"
}
```

**Expected Response (201)**:
```json
{
  "success": true,
  "message": "Certification added successfully",
  "data": {
    "certificationId": "cert-uuid",
    "title": "AWS Solutions Architect Associate",
    "courseUrl": "https://aws.amazon.com/certification/solutions-architect-associate",
    "completionDate": "2023-03-20"
  }
}
```

---

### **9️⃣ ADD EMPLOYMENT HISTORY**

**Endpoint**: `POST /api/profiles/employment`

**Headers**:
```
Authorization: Bearer <accessToken>
Content-Type: application/json
```

**Request Body**:
```json
{
  "company": "Tech Innovation Inc",
  "position": "Senior Software Engineer",
  "startDate": "2020-01-15",
  "endDate": "2023-06-30",
  "isCurrentPosition": false
}
```

**Expected Response (201)**:
```json
{
  "success": true,
  "message": "Employment history added successfully",
  "data": {
    "employmentId": "emp-uuid",
    "company": "Tech Innovation Inc",
    "position": "Senior Software Engineer",
    "startDate": "2020-01-15",
    "endDate": "2023-06-30",
    "isCurrentPosition": false
  }
}
```

---

### **🔟 PLACE A BID**

**Endpoint**: `POST /api/bids/place`

**Headers**:
```
Authorization: Bearer <accessToken>
Content-Type: application/json
```

**Request Body**:
```json
{
  "bidAmount": 500.00
}
```

**Expected Response (201)**:
```json
{
  "success": true,
  "message": "Bid placed successfully",
  "data": {
    "bidId": "bid-uuid",
    "userId": "122f8d29-1fc9-4d6e-996c-b7b4f69a79a4",
    "bidAmount": 500.00,
    "bidDate": "2024-04-05",
    "bidStatus": "pending",
    "sponsorshipBalance": 9500.00
  }
}
```

---

### **1️⃣1️⃣ GET TODAY'S BIDS**

**Endpoint**: `GET /api/bids/today`

**Headers**:
```
Authorization: Bearer <accessToken>
```

**Expected Response (200)**:
```json
{
  "success": true,
  "data": {
    "todaysBids": [
      {
        "bidId": "bid-uuid",
        "userId": "122f8d29-1fc9-4d6e-996c-b7b4f69a79a4",
        "bidAmount": 500.00,
        "bidDate": "2024-04-05",
        "bidStatus": "pending"
      }
    ]
  }
}
```

---

### **1️⃣2️⃣ GET FEATURED ALUMNUS (Public)**

**Endpoint**: `GET /api/bids/featured`

**Note**: No authentication needed!

**Expected Response (200)**:
```json
{
  "success": true,
  "data": {
    "featuredAlumnus": {
      "userId": "122f8d29-1fc9-4d6e-996c-b7b4f69a79a4",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john.doe@university.edu",
      "biography": "Passionate software engineer with 5 years of experience",
      "totalBidsWon": 0,
      "linkedinUrl": "https://linkedin.com/in/johndoe",
      "degrees": [
        {
          "title": "Bachelor of Science in Computer Science",
          "universityUrl": "https://www.oxford.ac.uk",
          "completionDate": "2020-06-15"
        }
      ],
      "certifications": [],
      "employment": []
    }
  }
}
```

---

### **1️⃣3️⃣ GENERATE API TOKEN**

**Endpoint**: `POST /api/tokens/generate`

**Headers**:
```
Authorization: Bearer <accessToken>
Content-Type: application/json
```

**Request Body**:
```json
{
  "name": "Mobile App Token"
}
```

**Expected Response (201)**:
```json
{
  "success": true,
  "message": "API token generated successfully",
  "data": {
    "tokenId": "token-uuid",
    "token": "sk_live_a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6",
    "name": "Mobile App Token",
    "expiresAt": "2025-04-05T19:45:00Z"
  }
}
```

---

### **1️⃣4️⃣ HEALTH CHECK**

**Endpoint**: `GET /health`

**Note**: No authentication needed!

**Expected Response (200)**:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-04-05T19:45:00Z"
}
```

---

## 📝 ADDITIONAL ENDPOINTS

### Get Bid History
```
GET /api/bids/history/:userId
Authorization: Bearer <accessToken>
```

### Update Profile
```
PUT /api/profiles/
Authorization: Bearer <accessToken>
Content-Type: application/json
```

**Request Body**:
```json
{
  "biography": "Updated biography",
  "linkedinUrl": "https://linkedin.com/in/johndoe-updated"
}
```

### Upload Profile Image
```
POST /api/profiles/upload-image
Authorization: Bearer <accessToken>
Content-Type: multipart/form-data
```

**Form Data**: Select `profileImage` file (JPEG, PNG, GIF, WebP, max 5MB)

### List API Tokens
```
GET /api/tokens/list
Authorization: Bearer <accessToken>
```

### Forgot Password
```
POST /api/auth/forgot-password
Content-Type: application/json
```

**Request Body**:
```json
{
  "email": "john.doe@university.edu"
}
```

---

## ⚡ POSTMAN SETUP STEPS

### **Step 1: Create Collection**
1. Open Postman
2. Click "Collections" → "Create New Collection"
3. Name it "Alumni API"

### **Step 2: Add Environment Variables**
1. Click "Environments" → "Create New Environment"
2. Name it "Development"
3. Add these variables:
   ```
   base_url = http://localhost:4000
   token = (leave empty - will populate after login)
   userId = (leave empty - will populate after registration)
   ```

### **Step 3: Add Requests**
1. Add requests as shown above
2. For each protected endpoint, use:
   - Header: `Authorization`
   - Value: `Bearer {{token}}`

### **Step 4: Test**
1. Start with registration
2. Copy userId and token
3. Use them in subsequent requests

---

## 🔒 AUTHENTICATION FLOW

```
1. Register → get userId
   ↓
2. Verify Email
   ↓
3. Login → get accessToken
   ↓
4. Use accessToken for all protected endpoints
```

---

## 📊 ALLOWED UNIVERSITY DOMAINS

- `university.edu`
- `test.edu`
- `college.edu`
- `alumni.com`
- `iit.ac.uk`

---

## 🔑 PASSWORD REQUIREMENTS

Password must have:
- ✓ At least 8 characters
- ✓ At least 1 uppercase letter (A-Z)
- ✓ At least 1 number (0-9)
- ✓ At least 1 special character (!@#$%^&*)

Example: `SecurePass123!` ✓

---

## 🚀 QUICK CURL COMMANDS

### Register
```bash
curl -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@university.edu",
    "password": "TestPassword123!",
    "firstName": "Test",
    "lastName": "User"
  }'
```

### Login
```bash
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@university.edu",
    "password": "TestPassword123!"
  }'
```

### Health Check
```bash
curl http://localhost:4000/health
```

---

## ✨ FEATURES YOU CAN TEST

- ✅ User registration and authentication
- ✅ Email verification (simulated)
- ✅ Profile creation and updates
- ✅ Education history (degrees, certifications, licenses, courses)
- ✅ Employment history
- ✅ Blind bidding system
- ✅ Public alumnus profiles
- ✅ API token generation
- ✅ Rate limiting
- ✅ Input validation

---

## 📞 SUPPORT

If you encounter issues:
1. Check server is running: `http://localhost:4000/health`
2. Verify email domain is in ALLOWED_UNIVERSITY_DOMAINS in `.env`
3. Check password meets requirements (8+ chars, uppercase, number, special)
4. Ensure `Content-Type: application/json` header is set

---

**Ready to test! 🚀**
