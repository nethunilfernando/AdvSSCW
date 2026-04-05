# Alumni Influencer Platform - API Documentation

## Base URL
```
http://localhost:3000/api
```

## Authentication
Most endpoints require JWT authentication via Bearer token:
```
Authorization: Bearer {jwt_token}
```

---

## Table of Contents
1. [Authentication Endpoints](#authentication-endpoints)
2. [Profile Endpoints](#profile-endpoints)
3. [Bidding Endpoints](#bidding-endpoints)
4. [API Token Management](#api-token-management)
5. [Error Codes](#error-codes)

---

## Authentication Endpoints

### 1. Register User

**Endpoint:** `POST /auth/register`

**Rate Limit:** 5 requests per 15 minutes

**Request Body:**
```json
{
  "email": "student@iit.edu",
  "password": "SecurePass123!",
  "firstName": "John",
  "lastName": "Doe"
}
```

**Validation Rules:**
- Email must be from university domain (configured in ENV)
- Password must be 8+ chars with uppercase, number, and special character
- First/Last name must be 2+ characters

**Success Response:** `201 Created`
```json
{
  "success": true,
  "message": "Registration successful. Please check your email for verification link",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "student@iit.edu",
    "firstName": "John",
    "lastName": "Doe"
  }
}
```

**Error Responses:**
```json
// 409 - Email already exists
{
  "success": false,
  "message": "User already exists with this email"
}

// 400 - Invalid email domain
{
  "success": false,
  "message": "Only university domain emails are allowed"
}

// 400 - Weak password
{
  "success": false,
  "message": "Password must be at least 8 characters, contain uppercase, number, and special character"
}
```

---

### 2. Verify Email

**Endpoint:** `GET /auth/verify-email/{token}`

**Parameters:**
- `token` (URL param): Email verification token sent to email

**Success Response:** `200 OK`
```json
{
  "success": true,
  "message": "Email verified successfully",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "student@iit.edu",
    "firstName": "John",
    "lastName": "Doe"
  }
}
```

**Error Response:**
```json
// 400 - Invalid or expired token
{
  "success": false,
  "message": "Verification token has expired"
}
```

---

### 3. Login User

**Endpoint:** `POST /auth/login`

**Rate Limit:** 5 requests per 15 minutes

**Request Body:**
```json
{
  "email": "student@iit.edu",
  "password": "SecurePass123!"
}
```

**Success Response:** `200 OK`
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "email": "student@iit.edu",
      "firstName": "John",
      "lastName": "Doe"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Response:**
```json
// 401 - Invalid credentials
{
  "success": false,
  "message": "Invalid email or password"
}

// 401 - Email not verified
{
  "success": false,
  "message": "Email not verified. Please check your email for verification link"
}
```

---

### 4. Initiate Password Reset

**Endpoint:** `POST /auth/forgot-password`

**Request Body:**
```json
{
  "email": "student@iit.edu"
}
```

**Success Response:** `200 OK`
```json
{
  "success": true,
  "message": "If email exists, reset link will be sent"
}
```

**Note:** Returns same message regardless of whether email exists (security feature)

---

### 5. Reset Password

**Endpoint:** `POST /auth/reset-password/{token}`

**Parameters:**
- `token` (URL param): Password reset token from email

**Request Body:**
```json
{
  "newPassword": "NewSecurePass123!"
}
```

**Success Response:** `200 OK`
```json
{
  "success": true,
  "message": "Password reset successful"
}
```

---

## Profile Endpoints

### 1. Create Profile

**Endpoint:** `POST /profiles/`

**Authentication:** Required

**Request Body:**
```json
{
  "biography": "Passionate full-stack developer with 5+ years experience",
  "linkedinUrl": "https://linkedin.com/in/johndoe"
}
```

**Success Response:** `201 Created`
```json
{
  "success": true,
  "message": "Profile created successfully",
  "data": {
    "id": "660e8400-e29b-41d4-a716-446655440001",
    "userId": "550e8400-e29b-41d4-a716-446655440000",
    "biography": "Passionate full-stack developer...",
    "linkedinUrl": "https://linkedin.com/in/johndoe",
    "totalBidsWon": 0,
    "bidsWonThisMonth": 0,
    "hasSpecialEventParticipation": false
  }
}
```

---

### 2. Get Profile

**Endpoint:** `GET /profiles/{userId}`

**Parameters:**
- `userId` (URL param): User's UUID

**Success Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "id": "660e8400-e29b-41d4-a716-446655440001",
    "userId": "550e8400-e29b-41d4-a716-446655440000",
    "biography": "...",
    "linkedinUrl": "https://linkedin.com/in/johndoe",
    "profileImageUrl": "/uploads/image-uuid.jpg",
    "totalBidsWon": 5,
    "bidsWonThisMonth": 2,
    "hasSpecialEventParticipation": false,
    "Degrees": [...],
    "Certifications": [...],
    "EmploymentHistories": [...]
  }
}
```

---

### 3. Update Profile

**Endpoint:** `PUT /profiles/`

**Authentication:** Required

**Request Body:**
```json
{
  "biography": "Updated biography",
  "linkedinUrl": "https://linkedin.com/in/updated-profile"
}
```

**Success Response:** `200 OK`

---

### 4. Upload Profile Image

**Endpoint:** `POST /profiles/upload-image`

**Authentication:** Required

**Content-Type:** `multipart/form-data`

**Form Fields:**
- `profileImage` (file): JPEG, PNG, GIF, or WebP image (max 5MB)

**Success Response:** `200 OK`
```json
{
  "success": true,
  "message": "Profile image uploaded successfully",
  "data": {
    "profileImageUrl": "/uploads/image-uuid.jpg",
    "profileImageKey": "image-uuid.jpg"
  }
}
```

---

## Education Endpoints

### Degrees

#### Add Degree
**Endpoint:** `POST /profiles/degrees`

**Authentication:** Required

**Request Body:**
```json
{
  "title": "Bachelor of Technology - Computer Science",
  "universityUrl": "https://iit.edu",
  "completionDate": "2022-05-15"
}
```

**Success Response:** `201 Created`

#### Get Degrees
**Endpoint:** `GET /profiles/{userId}/degrees`

#### Update Degree
**Endpoint:** `PUT /profiles/degrees/{degreeId}`

**Authentication:** Required

#### Delete Degree
**Endpoint:** `DELETE /profiles/degrees/{degreeId}`

**Authentication:** Required

---

### Certifications

#### Add Certification
**Endpoint:** `POST /profiles/certifications`

**Authentication:** Required

**Request Body:**
```json
{
  "title": "AWS Solutions Architect Professional",
  "courseUrl": "https://aws.amazon.com/certification",
  "completionDate": "2023-08-20"
}
```

#### Get Certifications
**Endpoint:** `GET /profiles/{userId}/certifications`

#### Update Certification
**Endpoint:** `PUT /profiles/certifications/{certId}`

#### Delete Certification
**Endpoint:** `DELETE /profiles/certifications/{certId}`

---

### Licenses

#### Add License
**Endpoint:** `POST /profiles/licenses`

**Request Body:**
```json
{
  "title": "Professional Engineer License",
  "issuerUrl": "https://pelsb.org",
  "completionDate": "2023-01-10"
}
```

#### Get Licenses
**Endpoint:** `GET /profiles/{userId}/licenses`

#### Update License
**Endpoint:** `PUT /profiles/licenses/{licenseId}`

#### Delete License
**Endpoint:** `DELETE /profiles/licenses/{licenseId}`

---

### Short Courses

#### Add Short Course
**Endpoint:** `POST /profiles/short-courses`

**Request Body:**
```json
{
  "title": "Machine Learning Fundamentals",
  "courseUrl": "https://coursera.org/course",
  "completionDate": "2024-03-15"
}
```

---

### Employment History

#### Add Employment
**Endpoint:** `POST /profiles/employment`

**Authentication:** Required

**Request Body:**
```json
{
  "company": "Tech Corporation Ltd",
  "position": "Senior Software Engineer",
  "startDate": "2020-01-15",
  "endDate": "2023-12-31",
  "isCurrentPosition": false
}
```

#### Get Employment History
**Endpoint:** `GET /profiles/{userId}/employment`

#### Update Employment
**Endpoint:** `PUT /profiles/employment/{empId}`

#### Delete Employment
**Endpoint:** `DELETE /profiles/employment/{empId}`

---

## Bidding Endpoints

### 1. Place Bid

**Endpoint:** `POST /bids/place`

**Authentication:** Required

**Rate Limit:** 10 requests per minute

**Request Body:**
```json
{
  "bidAmount": 250.00
}
```

**Validation:**
- Bid amount must be greater than 0
- User's sponsorship balance must be sufficient
- Can only increase bid (if bid already placed today)
- Only one bid per user per day

**Success Response:** `201 Created`
```json
{
  "success": true,
  "message": "Bid placed successfully",
  "data": {
    "id": "770e8400-e29b-41d4-a716-446655440002",
    "userId": "550e8400-e29b-41d4-a716-446655440000",
    "bidAmount": "250.00",
    "bidDate": "2024-04-05",
    "bidStatus": "pending",
    "bidRound": 1
  }
}
```

**Error Response:**
```json
// 400 - Insufficient balance
{
  "success": false,
  "message": "Insufficient sponsorship balance"
}

// 400 - Bid not higher than previous
{
  "success": false,
  "message": "New bid must be higher than previous bid"
}
```

---

### 2. Get Bid History

**Endpoint:** `GET /bids/history/{userId}`

**Parameters:**
- `userId` (URL param): User's UUID

**Success Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "id": "770e8400-e29b-41d4-a716-446655440002",
      "userId": "550e8400-e29b-41d4-a716-446655440000",
      "bidAmount": "250.00",
      "bidDate": "2024-04-05",
      "bidStatus": "won",
      "User": {
        "id": "550e8400-e29b-41d4-a716-446655440000",
        "email": "student@iit.edu",
        "firstName": "John",
        "lastName": "Doe"
      }
    }
  ]
}
```

---

### 3. Get Today's Bids

**Endpoint:** `GET /bids/today`

**Authentication:** Required

**Success Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "id": "770e8400-e29b-41d4-a716-446655440002",
      "userId": "550e8400-e29b-41d4-a716-446655440000",
      "bidAmount": "300.00",
      "bidDate": "2024-04-05",
      "bidStatus": "pending",
      "User": {
        "id": "550e8400-e29b-41d4-a716-446655440000",
        "email": "student@iit.edu",
        "firstName": "John",
        "lastName": "Doe"
      }
    }
  ]
}
```

---

### 4. Get Featured Alumnus (Public)

**Endpoint:** `GET /bids/featured`

**Authentication:** Not required

**Description:** Returns today's bid winner (Alumni of the Day)

**Success Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "email": "student@iit.edu",
      "firstName": "John",
      "lastName": "Doe"
    },
    "Profile": {
      "id": "660e8400-e29b-41d4-a716-446655440001",
      "biography": "Passionate full-stack developer...",
      "linkedinUrl": "https://linkedin.com/in/johndoe",
      "profileImageUrl": "/uploads/image-uuid.jpg",
      "totalBidsWon": 5
    },
    "bidAmount": "300.00"
  }
}
```

**No Winner Response:** `200 OK`
```json
{
  "success": true,
  "message": "No featured alumnus for today",
  "data": null
}
```

---

## API Token Management

### 1. Generate API Token

**Endpoint:** `POST /tokens/generate`

**Authentication:** Required

**Request Body:**
```json
{
  "tokenName": "Mobile App Integration"
}
```

**Success Response:** `201 Created`
```json
{
  "success": true,
  "message": "API token generated successfully",
  "data": {
    "id": "880e8400-e29b-41d4-a716-446655440003",
    "token": "5c3f8a2b9e1d4f7a6c8e9b0d2f4a7c9e1b3d5f7a9c1e3b5d7f9a1c3e5b7d9f1b",
    "name": "Mobile App Integration",
    "createdAt": "2024-04-05T10:30:00Z"
  }
}
```

**Important:** Store the token securely. It won't be shown again!

---

### 2. List Tokens

**Endpoint:** `GET /tokens/list`

**Authentication:** Required

**Success Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "id": "880e8400-e29b-41d4-a716-446655440003",
      "name": "Mobile App Integration",
      "createdAt": "2024-04-05T10:30:00Z",
      "lastUsedAt": "2024-04-05T12:45:00Z",
      "revokedAt": null,
      "expiresAt": null
    }
  ]
}
```

---

### 3. Revoke Token

**Endpoint:** `POST /tokens/revoke/{tokenId}`

**Authentication:** Required

**Parameters:**
- `tokenId` (URL param): Token's UUID

**Success Response:** `200 OK`
```json
{
  "success": true,
  "message": "Token revoked successfully"
}
```

---

### 4. Get Token Usage Stats

**Endpoint:** `GET /tokens/stats`

**Authentication:** Required

**Success Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "id": "880e8400-e29b-41d4-a716-446655440003",
      "name": "Mobile App Integration",
      "lastUsedAt": "2024-04-05T12:45:00Z",
      "createdAt": "2024-04-05T10:30:00Z"
    }
  ]
}
```

---

## Error Codes

### 400 Bad Request
- Invalid input data
- Validation errors
- Missing required fields

```json
{
  "success": false,
  "message": "Validation error",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ]
}
```

### 401 Unauthorized
- Missing or invalid token
- Token expired
- Email not verified

```json
{
  "success": false,
  "message": "Missing or invalid authorization header"
}
```

### 403 Forbidden
- Account inactive
- Insufficient permissions
- Monthly bid limit exceeded

```json
{
  "success": false,
  "message": "Monthly bid limit reached"
}
```

### 404 Not Found
- Resource not found

```json
{
  "success": false,
  "message": "Profile not found"
}
```

### 409 Conflict
- Duplicate entries
- Email already exists

```json
{
  "success": false,
  "message": "User already exists with this email",
  "field": "email"
}
```

### 429 Too Many Requests
- Rate limit exceeded

```json
{
  "success": false,
  "message": "Too many requests, please try again later"
}
```

### 500 Internal Server Error
- Server error

```json
{
  "success": false,
  "message": "Internal server error"
}
```

---

## Rate Limiting

### Limits by Endpoint Type

| Endpoint Type | Limit | Window |
|---|---|---|
| General | 100 requests | 15 minutes |
| Authentication | 5 requests | 15 minutes |
| Bidding | 10 requests | 1 minute |

### Rate Limit Headers

```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1617628800
```

---

## Common Use Cases

### Complete User Onboarding

1. **Register** → `POST /auth/register`
2. **Verify Email** → Click email link or `GET /auth/verify-email/{token}`
3. **Login** → `POST /auth/login` (save token)
4. **Create Profile** → `POST /profiles/`
5. **Add Education** → `POST /profiles/degrees`
6. **Add Employment** → `POST /profiles/employment`
7. **Upload Photo** → `POST /profiles/upload-image`

### Participate in Bidding

1. **Place Bid** → `POST /bids/place`
2. **Check Status** → `GET /bids/history/{userId}`
3. **View Results** → `GET /bids/featured` (next day after midnight)

### API Integration

1. **Generate Token** → `POST /tokens/generate`
2. **Use Token** → Add `X-API-Key: {token}` to requests
3. **Monitor Usage** → `GET /tokens/stats`
4. **Revoke if Needed** → `POST /tokens/revoke/{tokenId}`

---

## Swagger/OpenAPI Support

API documentation can be accessed at:
```
http://localhost:3000/api-docs
```

Export this documentation to OpenAPI 3.0 format for integration with tools like Swagger UI.

---

## Changelog

### v1.0.0 (Initial Release)
- Authentication system with email verification
- Profile management with education/employment history
- Blind bidding system
- API token management
- Rate limiting and security features

---

**Last Updated:** April 5, 2024
**Version:** 1.0.0
