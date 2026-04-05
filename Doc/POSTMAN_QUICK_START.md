# 🚀 POSTMAN QUICK START - Copy & Paste Ready

## Step-by-Step Guide to Testing in Postman

### **STEP 1: Open Postman and Create Request**

1. Open Postman
2. Click **"+" button** to create a new request tab
3. Change method to **POST**
4. Enter URL: `http://localhost:4000/api/auth/register`

### **STEP 2: Register User**

**Method**: POST  
**URL**: `http://localhost:4000/api/auth/register`

**Headers Tab**: Add these headers:
```
Key: Content-Type
Value: application/json
```

**Body Tab**:
1. Select "raw"
2. Select "JSON" from dropdown
3. Paste this:

```json
{
  "email": "john.doe@university.edu",
  "password": "SecurePass123!",
  "firstName": "John",
  "lastName": "Doe"
}
```

4. Click **Send**

**Expected Response**:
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

✅ **Save the userId and email**

---

### **STEP 3: Verify Email**

**Method**: GET  
**URL**: `http://localhost:4000/api/auth/verify-email/any-token`

**Click Send** → You should get success response

---

### **STEP 4: Login**

**Method**: POST  
**URL**: `http://localhost:4000/api/auth/login`

**Headers**: 
```
Content-Type: application/json
```

**Body** (raw JSON):
```json
{
  "email": "john.doe@university.edu",
  "password": "SecurePass123!"
}
```

**Click Send**

**Expected Response**:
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

✅ **Copy the accessToken - you'll need it for the next requests!**

---

### **STEP 5: Create Profile**

**Method**: POST  
**URL**: `http://localhost:4000/api/profiles/`

**Headers**:
```
Content-Type: application/json
Authorization: Bearer <PASTE_YOUR_ACCESS_TOKEN_HERE>
```

**Body** (raw JSON):
```json
{
  "biography": "Passionate software engineer with 5 years of experience",
  "linkedinUrl": "https://linkedin.com/in/johndoe"
}
```

**Click Send** ✅

---

### **STEP 6: Get Your Profile**

**Method**: GET  
**URL**: `http://localhost:4000/api/profiles/122f8d29-1fc9-4d6e-996c-b7b4f69a79a4`

(Replace with your userId)

**Click Send** ✅

---

### **STEP 7: Add Education**

**Method**: POST  
**URL**: `http://localhost:4000/api/profiles/degrees`

**Headers**:
```
Content-Type: application/json
Authorization: Bearer <YOUR_ACCESS_TOKEN>
```

**Body** (raw JSON):
```json
{
  "title": "Bachelor of Science in Computer Science",
  "universityUrl": "https://www.oxford.ac.uk",
  "completionDate": "2020-06-15"
}
```

**Click Send** ✅

---

### **STEP 8: Add Certification**

**Method**: POST  
**URL**: `http://localhost:4000/api/profiles/certifications`

**Headers**:
```
Content-Type: application/json
Authorization: Bearer <YOUR_ACCESS_TOKEN>
```

**Body** (raw JSON):
```json
{
  "title": "AWS Solutions Architect Associate",
  "courseUrl": "https://aws.amazon.com/certification",
  "completionDate": "2023-03-20"
}
```

**Click Send** ✅

---

### **STEP 9: Add Work Experience**

**Method**: POST  
**URL**: `http://localhost:4000/api/profiles/employment`

**Headers**:
```
Content-Type: application/json
Authorization: Bearer <YOUR_ACCESS_TOKEN>
```

**Body** (raw JSON):
```json
{
  "company": "Tech Innovation Inc",
  "position": "Senior Software Engineer",
  "startDate": "2020-01-15",
  "endDate": "2023-06-30",
  "isCurrentPosition": false
}
```

**Click Send** ✅

---

### **STEP 10: Place a Bid**

**Method**: POST  
**URL**: `http://localhost:4000/api/bids/place`

**Headers**:
```
Content-Type: application/json
Authorization: Bearer <YOUR_ACCESS_TOKEN>
```

**Body** (raw JSON):
```json
{
  "bidAmount": 500.00
}
```

**Click Send** ✅

---

### **STEP 11: Get Today's Bids**

**Method**: GET  
**URL**: `http://localhost:4000/api/bids/today`

**Headers**:
```
Authorization: Bearer <YOUR_ACCESS_TOKEN>
```

**Click Send** ✅

---

### **STEP 12: View Featured Alumnus (Public)**

**Method**: GET  
**URL**: `http://localhost:4000/api/bids/featured`

**No authentication needed!**

**Click Send** ✅

---

### **STEP 13: Generate API Token**

**Method**: POST  
**URL**: `http://localhost:4000/api/tokens/generate`

**Headers**:
```
Content-Type: application/json
Authorization: Bearer <YOUR_ACCESS_TOKEN>
```

**Body** (raw JSON):
```json
{
  "name": "Mobile App Token"
}
```

**Click Send** ✅

---

### **STEP 14: Health Check**

**Method**: GET  
**URL**: `http://localhost:4000/health`

**No authentication needed!**

**Click Send** ✅

---

## 🎯 Environment Variables (Optional but Recommended)

### Setup in Postman:

1. Click **"Environments"** (left sidebar)
2. Click **"Create"**
3. Name: `Alumni API Dev`
4. Add these variables:

| Variable | Initial Value | Current Value |
|----------|---|---|
| `base_url` | `http://localhost:4000` | `http://localhost:4000` |
| `token` | (empty) | (Will be filled after login) |
| `userId` | (empty) | (Will be filled after register) |

### Then in your requests, use:
- URL: `{{base_url}}/api/auth/register`
- Authorization: `Bearer {{token}}`

---

## 📋 All Endpoints Reference

| Endpoint | Method | Auth | Purpose |
|----------|--------|------|---------|
| `/api/auth/register` | POST | No | Create account |
| `/api/auth/login` | POST | No | Login |
| `/api/auth/verify-email/:token` | GET | No | Verify email |
| `/api/profiles/` | POST | Yes | Create profile |
| `/api/profiles/:userId` | GET | No | View profile |
| `/api/profiles/` | PUT | Yes | Update profile |
| `/api/profiles/degrees` | POST | Yes | Add degree |
| `/api/profiles/degrees` | GET | Yes | View degrees |
| `/api/profiles/certifications` | POST | Yes | Add certification |
| `/api/profiles/certifications` | GET | Yes | View certifications |
| `/api/profiles/employment` | POST | Yes | Add job |
| `/api/profiles/employment` | GET | Yes | View jobs |
| `/api/bids/place` | POST | Yes | Place bid |
| `/api/bids/today` | GET | Yes | Today's bids |
| `/api/bids/featured` | GET | No | Featured alumni |
| `/api/tokens/generate` | POST | Yes | Create API key |
| `/health` | GET | No | Server status |

---

## ⚠️ Common Mistakes to Avoid

1. **Missing Authorization Header**
   - For protected endpoints, MUST include: `Authorization: Bearer <token>`
   - Use the `accessToken` from login response

2. **Wrong Email Domain**
   - Only use: `@university.edu`, `@test.edu`, `@college.edu`, `@alumni.com`, `@iit.ac.uk`
   - Example: `john@university.edu` ✅
   - Wrong: `john@gmail.com` ❌

3. **Weak Password**
   - Must have: 8+ chars, uppercase, number, special character
   - Example: `SecurePass123!` ✅
   - Wrong: `password` ❌

4. **Content-Type Header Missing**
   - For POST/PUT requests, add: `Content-Type: application/json`

5. **Invalid JSON in Body**
   - Check for trailing commas
   - Check quotes are correct
   - Use Postman's format button (Ctrl+B) to auto-format

---

## 🔍 Debugging Tips

### If you get 404:
- Check the URL is spelled correctly
- Check the server is running on port 4000

### If you get 401 (Unauthorized):
- Make sure you have a valid token
- Token might be expired (7 days)
- Check the Authorization header format

### If you get 400 (Bad Request):
- Check your JSON syntax
- Check required fields are present
- Check email domain is in allowed list

### To see detailed errors:
- Look at the response body in Postman
- The error message will tell you what's wrong

---

## 📸 Visual Guide

### How to Set Headers:
```
Postman → Headers Tab
┌─────────────────────────────────┐
│ Key: Authorization              │
│ Value: Bearer eyJ...            │
├─────────────────────────────────┤
│ Key: Content-Type               │
│ Value: application/json         │
└─────────────────────────────────┘
```

### How to Set Body:
```
Postman → Body Tab → raw → JSON (from dropdown)
┌─────────────────────────────────┐
│ {                               │
│   "email": "test@university..   │
│   "password": "Test...          │
│ }                               │
└─────────────────────────────────┘
```

---

## ✅ Verification Checklist

- [ ] Registered user successfully
- [ ] Logged in and got access token
- [ ] Created profile
- [ ] Added education
- [ ] Added certification
- [ ] Added work experience
- [ ] Placed a bid
- [ ] Viewed today's bids
- [ ] Viewed featured alumni
- [ ] Generated API token
- [ ] Server health check passed

---

## 🎉 You're All Set!

Start with Step 1 and follow through all steps. Each should return a success response with `"success": true`.

**Good luck with testing! 🚀**
