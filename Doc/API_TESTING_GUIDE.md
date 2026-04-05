# Alumni Influencer Platform API - Testing Guide

## 🚀 Server Status
- **Server**: Running on `http://localhost:4000`
- **Environment**: Development
- **Database**: Demo mode (no MySQL required for testing endpoints)
- **Status**: ✅ Ready for testing

---

## 📋 BASE INFORMATION

**Base URL**: `http://localhost:4000`

**Required Headers**:
- `Content-Type: application/json`

**Authentication**: 
- Use `Authorization: Bearer <token>` for protected endpoints
- Or use `X-API-Key: <token>` for API token authentication

**Allowed University Domains**: `iit.ac.uk`, `university.edu`, `test.edu`, `college.edu`, `alumni.com`

---

## 🔐 AUTHENTICATION ENDPOINTS

### 1. **Register New User**
```
POST /api/auth/register
```

**Request Body**:
```json
{
  "email": "john.doe@university.edu",
  "password": "SecurePassword123!",
  "firstName": "John",
  "lastName": "Doe"
}
```

**Response (Success - 201)**:
```json
{
  "success": true,
  "message": "User registered successfully. Please check your email to verify your account.",
  "data": {
    "userId": "550e8400-e29b-41d4-a716-446655440000",
    "email": "john.doe@university.edu",
    "firstName": "John",
    "lastName": "Doe"
  }
}
```

**Requirements**:
- Email must be from allowed university domain
- Password must contain: 8+ chars, uppercase letter, number, special character
- Email must be unique

---

### 2. **Verify Email**
```
GET /api/auth/verify-email/:token
```

**Example URL**:
```
http://localhost:4000/api/auth/verify-email/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response (Success - 200)**:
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

### 3. **Login**
```
POST /api/auth/login
```

**Request Body**:
```json
{
  "email": "john.doe@university.edu",
  "password": "SecurePassword123!"
}
```

**Response (Success - 200)**:
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "userId": "550e8400-e29b-41d4-a716-446655440000",
    "email": "john.doe@university.edu",
    "firstName": "John",
    "lastName": "Doe",
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresIn": "7d"
  }
}
```

**Requirements**:
- Email must be verified before login
- Account must be active

---

### 4. **Forgot Password**
```
POST /api/auth/forgot-password
```

**Request Body**:
```json
{
  "email": "john.doe@university.edu"
}
```

**Response (Success - 200)**:
```json
{
  "success": true,
  "message": "Password reset link sent to your email"
}
```

---

### 5. **Reset Password**
```
POST /api/auth/reset-password/:token
```

**Request Body**:
```json
{
  "newPassword": "NewSecurePassword456!"
}
```

**Response (Success - 200)**:
```json
{
  "success": true,
  "message": "Password reset successfully"
}
```

---

## 👤 PROFILE ENDPOINTS

### 6. **Create Profile**
```
POST /api/profiles/
Authorization: Bearer <token>
```

**Request Body**:
```json
{
  "biography": "Passionate software engineer with 5 years of experience",
  "linkedinUrl": "https://linkedin.com/in/johndoe"
}
```

**Response (Success - 201)**:
```json
{
  "success": true,
  "message": "Profile created successfully",
  "data": {
    "profileId": "650e8400-e29b-41d4-a716-446655440001",
    "userId": "550e8400-e29b-41d4-a716-446655440000",
    "biography": "Passionate software engineer with 5 years of experience",
    "linkedinUrl": "https://linkedin.com/in/johndoe",
    "totalBidsWon": 0,
    "bidsWonThisMonth": 0
  }
}
```

---

### 7. **Get Profile**
```
GET /api/profiles/:userId
```

**Example URL**:
```
http://localhost:4000/api/profiles/550e8400-e29b-41d4-a716-446655440000
```

**Response (Success - 200)**:
```json
{
  "success": true,
  "data": {
    "profile": {
      "profileId": "650e8400-e29b-41d4-a716-446655440001",
      "userId": "550e8400-e29b-41d4-a716-446655440000",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john.doe@university.edu",
      "biography": "Passionate software engineer with 5 years of experience",
      "linkedinUrl": "https://linkedin.com/in/johndoe",
      "totalBidsWon": 3,
      "bidsWonThisMonth": 1
    }
  }
}
```

---

### 8. **Update Profile**
```
PUT /api/profiles/
Authorization: Bearer <token>
```

**Request Body**:
```json
{
  "biography": "Updated biography",
  "linkedinUrl": "https://linkedin.com/in/johndoe-updated"
}
```

**Response (Success - 200)**:
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "data": {
    "biography": "Updated biography",
    "linkedinUrl": "https://linkedin.com/in/johndoe-updated"
  }
}
```

---

### 9. **Upload Profile Image**
```
POST /api/profiles/upload-image
Authorization: Bearer <token>
Content-Type: multipart/form-data
```

**Form Data**:
- `profileImage`: (file) - Image file (JPEG, PNG, GIF, WebP, max 5MB)

**Response (Success - 200)**:
```json
{
  "success": true,
  "message": "Profile image uploaded successfully",
  "data": {
    "imageUrl": "http://localhost:4000/uploads/profile-550e8400-e29b-41d4-a716-446655440000.jpg",
    "imageKey": "profile-550e8400-e29b-41d4-a716-446655440000.jpg"
  }
}
```

---

## 🎓 EDUCATION ENDPOINTS

### 10. **Add Degree**
```
POST /api/profiles/degrees
Authorization: Bearer <token>
```

**Request Body**:
```json
{
  "title": "Bachelor of Science in Computer Science",
  "universityUrl": "https://www.oxford.ac.uk",
  "completionDate": "2020-06-15"
}
```

**Response (Success - 201)**:
```json
{
  "success": true,
  "message": "Degree added successfully",
  "data": {
    "degreeId": "750e8400-e29b-41d4-a716-446655440002",
    "title": "Bachelor of Science in Computer Science",
    "universityUrl": "https://www.oxford.ac.uk",
    "completionDate": "2020-06-15"
  }
}
```

---

### 11. **Get All Degrees**
```
GET /api/profiles/degrees
Authorization: Bearer <token>
```

**Response (Success - 200)**:
```json
{
  "success": true,
  "data": {
    "degrees": [
      {
        "degreeId": "750e8400-e29b-41d4-a716-446655440002",
        "title": "Bachelor of Science in Computer Science",
        "universityUrl": "https://www.oxford.ac.uk",
        "completionDate": "2020-06-15"
      }
    ]
  }
}
```

---

### 12. **Update Degree**
```
PUT /api/profiles/degrees/:degreeId
Authorization: Bearer <token>
```

**Request Body**:
```json
{
  "title": "Master of Science in Computer Science",
  "universityUrl": "https://www.cambridge.ac.uk",
  "completionDate": "2022-06-15"
}
```

**Response (Success - 200)**:
```json
{
  "success": true,
  "message": "Degree updated successfully",
  "data": {
    "degreeId": "750e8400-e29b-41d4-a716-446655440002",
    "title": "Master of Science in Computer Science",
    "universityUrl": "https://www.cambridge.ac.uk",
    "completionDate": "2022-06-15"
  }
}
```

---

### 13. **Delete Degree**
```
DELETE /api/profiles/degrees/:degreeId
Authorization: Bearer <token>
```

**Response (Success - 200)**:
```json
{
  "success": true,
  "message": "Degree deleted successfully"
}
```

---

## 🏆 CERTIFICATIONS ENDPOINTS

### 14. **Add Certification**
```
POST /api/profiles/certifications
Authorization: Bearer <token>
```

**Request Body**:
```json
{
  "title": "AWS Solutions Architect Associate",
  "courseUrl": "https://aws.amazon.com/certification",
  "completionDate": "2023-03-20"
}
```

**Response (Success - 201)**:
```json
{
  "success": true,
  "message": "Certification added successfully",
  "data": {
    "certificationId": "850e8400-e29b-41d4-a716-446655440003",
    "title": "AWS Solutions Architect Associate",
    "courseUrl": "https://aws.amazon.com/certification",
    "completionDate": "2023-03-20"
  }
}
```

---

### 15. **Get All Certifications**
```
GET /api/profiles/certifications
Authorization: Bearer <token>
```

---

### 16. **Update Certification**
```
PUT /api/profiles/certifications/:certificationId
Authorization: Bearer <token>
```

---

### 17. **Delete Certification**
```
DELETE /api/profiles/certifications/:certificationId
Authorization: Bearer <token>
```

---

## 📜 LICENSES ENDPOINTS

### 18. **Add License**
```
POST /api/profiles/licenses
Authorization: Bearer <token>
```

**Request Body**:
```json
{
  "title": "PMP - Project Management Professional",
  "issuerUrl": "https://www.pmi.org",
  "completionDate": "2021-09-10"
}
```

---

### 19. **Get All Licenses**
```
GET /api/profiles/licenses
Authorization: Bearer <token>
```

---

### 20. **Update License**
```
PUT /api/profiles/licenses/:licenseId
Authorization: Bearer <token>
```

---

### 21. **Delete License**
```
DELETE /api/profiles/licenses/:licenseId
Authorization: Bearer <token>
```

---

## 📚 SHORT COURSES ENDPOINTS

### 22. **Add Short Course**
```
POST /api/profiles/courses
Authorization: Bearer <token>
```

**Request Body**:
```json
{
  "title": "Advanced React Development",
  "courseUrl": "https://udemy.com/advanced-react",
  "completionDate": "2023-12-05"
}
```

---

### 23. **Get All Short Courses**
```
GET /api/profiles/courses
Authorization: Bearer <token>
```

---

### 24. **Update Short Course**
```
PUT /api/profiles/courses/:courseId
Authorization: Bearer <token>
```

---

### 25. **Delete Short Course**
```
DELETE /api/profiles/courses/:courseId
Authorization: Bearer <token>
```

---

## 💼 EMPLOYMENT HISTORY ENDPOINTS

### 26. **Add Employment History**
```
POST /api/profiles/employment
Authorization: Bearer <token>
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

**Response (Success - 201)**:
```json
{
  "success": true,
  "message": "Employment history added successfully",
  "data": {
    "employmentId": "950e8400-e29b-41d4-a716-446655440004",
    "company": "Tech Innovation Inc",
    "position": "Senior Software Engineer",
    "startDate": "2020-01-15",
    "endDate": "2023-06-30",
    "isCurrentPosition": false
  }
}
```

---

### 27. **Get All Employment History**
```
GET /api/profiles/employment
Authorization: Bearer <token>
```

---

### 28. **Update Employment History**
```
PUT /api/profiles/employment/:employmentId
Authorization: Bearer <token>
```

---

### 29. **Delete Employment History**
```
DELETE /api/profiles/employment/:employmentId
Authorization: Bearer <token>
```

---

## 💰 BIDDING ENDPOINTS

### 30. **Place Bid**
```
POST /api/bids/place
Authorization: Bearer <token>
```

**Request Body**:
```json
{
  "bidAmount": 500.00
}
```

**Response (Success - 201)**:
```json
{
  "success": true,
  "message": "Bid placed successfully",
  "data": {
    "bidId": "a50e8400-e29b-41d4-a716-446655440005",
    "userId": "550e8400-e29b-41d4-a716-446655440000",
    "bidAmount": 500.00,
    "bidDate": "2024-04-05",
    "bidStatus": "pending",
    "sponsorshipBalance": 9500.00
  }
}
```

**Requirements**:
- User must have sufficient balance
- Can only bid once per day
- Bid must be higher than previous bid (if updating)

---

### 31. **Get Bid History**
```
GET /api/bids/history/:userId
Authorization: Bearer <token>
```

**Example URL**:
```
http://localhost:4000/api/bids/history/550e8400-e29b-41d4-a716-446655440000
```

**Response (Success - 200)**:
```json
{
  "success": true,
  "data": {
    "bids": [
      {
        "bidId": "a50e8400-e29b-41d4-a716-446655440005",
        "bidAmount": 500.00,
        "bidDate": "2024-04-05",
        "bidStatus": "pending"
      },
      {
        "bidId": "b50e8400-e29b-41d4-a716-446655440006",
        "bidAmount": 750.00,
        "bidDate": "2024-04-04",
        "bidStatus": "won"
      }
    ]
  }
}
```

---

### 32. **Get Today's Bids**
```
GET /api/bids/today
Authorization: Bearer <token>
```

**Response (Success - 200)**:
```json
{
  "success": true,
  "data": {
    "todaysBids": [
      {
        "bidId": "a50e8400-e29b-41d4-a716-446655440005",
        "userId": "550e8400-e29b-41d4-a716-446655440000",
        "bidAmount": 500.00,
        "bidDate": "2024-04-05",
        "bidStatus": "pending"
      }
    ]
  }
}
```

---

### 33. **Get Featured Alumnus (Today's Winner)**
```
GET /api/bids/featured
```

**Response (Success - 200)**:
```json
{
  "success": true,
  "data": {
    "featuredAlumnus": {
      "userId": "550e8400-e29b-41d4-a716-446655440000",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john.doe@university.edu",
      "biography": "Passionate software engineer",
      "profileImage": "http://localhost:4000/uploads/profile-550e8400.jpg",
      "totalBidsWon": 3,
      "linkedinUrl": "https://linkedin.com/in/johndoe",
      "degrees": [],
      "certifications": [],
      "licenses": [],
      "courses": [],
      "employment": []
    }
  }
}
```

---

## 🔑 API TOKEN ENDPOINTS

### 34. **Generate API Token**
```
POST /api/tokens/generate
Authorization: Bearer <token>
```

**Request Body**:
```json
{
  "name": "Mobile App Token"
}
```

**Response (Success - 201)**:
```json
{
  "success": true,
  "message": "API token generated successfully",
  "data": {
    "tokenId": "c50e8400-e29b-41d4-a716-446655440007",
    "token": "sk_live_a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6",
    "name": "Mobile App Token",
    "expiresAt": "2025-04-05T19:45:00Z"
  }
}
```

---

### 35. **List All Tokens**
```
GET /api/tokens/list
Authorization: Bearer <token>
```

**Response (Success - 200)**:
```json
{
  "success": true,
  "data": {
    "tokens": [
      {
        "tokenId": "c50e8400-e29b-41d4-a716-446655440007",
        "name": "Mobile App Token",
        "lastUsedAt": "2024-04-05T10:30:00Z",
        "revokedAt": null,
        "expiresAt": "2025-04-05T19:45:00Z",
        "createdAt": "2024-04-05T19:45:00Z"
      }
    ]
  }
}
```

---

### 36. **Revoke Token**
```
POST /api/tokens/revoke/:tokenId
Authorization: Bearer <token>
```

**Response (Success - 200)**:
```json
{
  "success": true,
  "message": "Token revoked successfully"
}
```

---

### 37. **Get Token Usage Statistics**
```
GET /api/tokens/stats
Authorization: Bearer <token>
```

**Response (Success - 200)**:
```json
{
  "success": true,
  "data": {
    "totalTokens": 3,
    "activeTokens": 2,
    "revokedTokens": 1,
    "tokens": [
      {
        "tokenId": "c50e8400-e29b-41d4-a716-446655440007",
        "name": "Mobile App Token",
        "status": "active",
        "lastUsedAt": "2024-04-05T10:30:00Z"
      }
    ]
  }
}
```

---

## ⚡ SYSTEM ENDPOINT

### 38. **Health Check**
```
GET /health
```

**Response (Success - 200)**:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-04-05T19:45:00Z"
}
```

---

## 🧪 TESTING WORKFLOW

### Step 1: Register User
1. Use endpoint **#1** with a valid university email
2. Copy the userId from response

### Step 2: Verify Email (Simulated)
- In demo mode, use the endpoint **#2** with the token from email
- In production, check your email for verification link

### Step 3: Login
1. Use endpoint **#3** with registered credentials
2. Copy the accessToken from response

### Step 4: Create Profile
1. Use endpoint **#6** with the accessToken
2. Add biography and LinkedIn URL

### Step 5: Add Education & Experience
1. Use endpoints **#10-29** to add degrees, certifications, licenses, courses, employment
2. All require the accessToken

### Step 6: Place a Bid
1. Use endpoint **#30** with bid amount
2. Requires active profile

### Step 7: Check Featured Alumnus
1. Use endpoint **#33** (public, no auth needed)
2. See today's winner

---

## ❌ ERROR RESPONSES

### Invalid University Email
```json
{
  "success": false,
  "message": "Only university domain emails are allowed"
}
```

### Weak Password
```json
{
  "success": false,
  "message": "Password must be at least 8 characters with uppercase, number, and special character"
}
```

### Unauthorized (Missing Token)
```json
{
  "success": false,
  "message": "Unauthorized - No token provided"
}
```

### Email Not Verified
```json
{
  "success": false,
  "message": "Please verify your email before logging in"
}
```

### Insufficient Balance
```json
{
  "success": false,
  "message": "Insufficient sponsorship balance"
}
```

---

## 📝 TESTING NOTES

1. **Database**: Currently running in demo mode (no MySQL). Data is not persisted between server restarts.
2. **Email Verification**: In development, verification is simulated. In production, check email.
3. **Bid Selection**: Winner is selected daily at midnight (configurable in `.env`).
4. **Rate Limiting**: 
   - General: 100 req/15min
   - Auth: 5 req/15min
   - Bid: 10 req/1min
5. **Token Expiry**: 
   - Access token: 7 days
   - Refresh token: 30 days
   - Verification token: 24 hours

---

## 🎯 QUICK TEST SEQUENCE

```bash
# 1. Test health
curl http://localhost:4000/health

# 2. Register
curl -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@university.edu",
    "password": "TestPassword123!",
    "firstName": "Test",
    "lastName": "User"
  }'

# 3. Login
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@university.edu",
    "password": "TestPassword123!"
  }'

# 4. Use the returned accessToken for authenticated endpoints
```

---

**Ready to test! 🚀**
