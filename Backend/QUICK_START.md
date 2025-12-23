# Quick Start Guide

## Running the Server

```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

## Testing with cURL

### 1. Register a User
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123"
  }'
```

### 2. Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

Save the token from the response!

### 3. Get Current User
```bash
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### 4. Create Child Profile
```bash
curl -X POST http://localhost:3000/api/child \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Emma",
    "age": 7,
    "preferences": {
      "favoriteCategories": ["adventure", "fantasy"]
    }
  }'
```

### 5. Get All Stories
```bash
curl -X GET "http://localhost:3000/api/story?page=1&limit=10"
```

### 6. Search Stories
```bash
curl -X GET "http://localhost:3000/api/story/search?q=magic&page=1&limit=10"
```

## Testing with Postman/Thunder Client

1. Import the endpoints from the walkthrough.md
2. Set up environment variables:
   - `base_url`: http://localhost:3000
   - `token`: (set after login)
3. Use `{{base_url}}` and `{{token}}` in requests

## Health Check

```bash
curl http://localhost:3000/health
```

Expected response:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2025-12-16T15:09:21.000Z"
}
```

## Create Admin User

To test admin features, manually update a user in MongoDB:

```javascript
// In MongoDB Compass or shell
db.users.updateOne(
  { email: "test@example.com" },
  { $set: { role: "admin" } }
)
```

Then you can access admin endpoints like:
- POST `/api/story` - Create stories
- GET `/api/admin/dashboard/stats` - View statistics
- POST `/api/admin/events` - Create events
