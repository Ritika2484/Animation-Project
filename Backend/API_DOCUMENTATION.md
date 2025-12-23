# Story App Backend - API Documentation

## Base URL
```
http://localhost:3000/api
```

## Authentication
Most endpoints require authentication. Include the JWT token in the Authorization header:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## 📋 Table of Contents
1. [Authentication](#authentication-endpoints)
2. [User Management](#user-endpoints)
3. [Child Profiles](#child-profile-endpoints)
4. [Stories](#story-endpoints)
5. [Progress Tracking](#progress-endpoints)
6. [Bookmarks](#bookmark-endpoints)
7. [File Upload](#upload-endpoints)
8. [Admin](#admin-endpoints)

---

## Authentication Endpoints

### Register User
**POST** `/auth/register`

**Body:**
```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "...",
      "username": "johndoe",
      "email": "john@example.com",
      "role": "user"
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

### Login
**POST** `/auth/login`

**Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Get Current User
**GET** `/auth/me`
- Requires: Authentication

### Logout
**GET** `/auth/logout`
- Requires: Authentication

---

## User Endpoints

### Get Profile
**GET** `/user/profile`
- Requires: Authentication

### Update Profile
**PUT** `/user/profile`
- Requires: Authentication

**Body:**
```json
{
  "username": "newusername",
  "firstName": "John",
  "lastName": "Doe",
  "phoneNumber": "+1234567890"
}
```

### Change Password
**PUT** `/user/change-password`
- Requires: Authentication

**Body:**
```json
{
  "oldPassword": "oldpass123",
  "newPassword": "newpass123"
}
```

### Get User Statistics
**GET** `/user/stats`
- Requires: Authentication

### Delete Account
**DELETE** `/user/account`
- Requires: Authentication

---

## Child Profile Endpoints

### Create Child Profile
**POST** `/child`
- Requires: Authentication

**Body:**
```json
{
  "name": "Emma",
  "age": 7,
  "preferences": {
    "favoriteCategories": ["adventure", "fantasy"],
    "readingLevel": "intermediate"
  }
}
```

### Get All Child Profiles
**GET** `/child`
- Requires: Authentication

### Get Child Profile by ID
**GET** `/child/:id`
- Requires: Authentication

### Update Child Profile
**PUT** `/child/:id`
- Requires: Authentication

**Body:**
```json
{
  "name": "Emma Smith",
  "age": 8,
  "preferences": {
    "favoriteCategories": ["adventure", "fantasy", "science"]
  }
}
```

### Delete Child Profile
**DELETE** `/child/:id`
- Requires: Authentication

---

## Story Endpoints

### Get All Stories (Paginated)
**GET** `/story?page=1&limit=10&category=adventure&ageGroup=6-8`
- Public endpoint

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)
- `category` (optional): Filter by category
- `ageGroup` (optional): Filter by age group

### Search Stories
**GET** `/story/search?q=magic&page=1&limit=10`
- Public endpoint

**Query Parameters:**
- `q` (required): Search query
- `page` (optional): Page number
- `limit` (optional): Items per page

### Get Stories by Category
**GET** `/story/category/:category?page=1&limit=10`
- Public endpoint

**Categories:**
- adventure
- fantasy
- educational
- fairy-tale
- science
- animals
- friendship
- mystery

### Get Story by ID
**GET** `/story/:id`
- Public endpoint

### Get Recommendations
**GET** `/story/recommendations/:childId?limit=10`
- Public endpoint

### Create Story (Admin Only)
**POST** `/story`
- Requires: Authentication + Admin Role

**Body:**
```json
{
  "title": "The Magic Forest",
  "description": "An adventure in a magical forest",
  "content": "Once upon a time in a magical forest...",
  "coverImage": "/uploads/cover.jpg",
  "ageGroup": "6-8",
  "category": "adventure",
  "tags": ["magic", "forest", "adventure"],
  "author": "Story Author"
}
```

### Update Story (Admin Only)
**PUT** `/story/:id`
- Requires: Authentication + Admin Role

### Delete Story (Admin Only)
**DELETE** `/story/:id`
- Requires: Authentication + Admin Role

---

## Progress Endpoints

### Update Reading Progress
**POST** `/progress/update`
- Requires: Authentication

**Body:**
```json
{
  "childId": "child_id_here",
  "storyId": "story_id_here",
  "progress": 45,
  "lastReadPosition": 1250
}
```

### Mark Story as Complete
**POST** `/progress/complete`
- Requires: Authentication

**Body:**
```json
{
  "childId": "child_id_here",
  "storyId": "story_id_here"
}
```

### Get Child's Progress
**GET** `/progress/child/:childId`
- Requires: Authentication

### Get Child's Progress Statistics
**GET** `/progress/child/:childId/stats`
- Requires: Authentication

---

## Bookmark Endpoints

### Add Bookmark
**POST** `/bookmark/add`
- Requires: Authentication

**Body:**
```json
{
  "childId": "child_id_here",
  "storyId": "story_id_here",
  "note": "Optional note about this bookmark"
}
```

### Remove Bookmark
**DELETE** `/bookmark/remove/:bookmarkId`
- Requires: Authentication

### Get Child's Bookmarks
**GET** `/bookmark/child/:childId`
- Requires: Authentication

### Check if Story is Bookmarked
**GET** `/bookmark/check/:childId/:storyId`
- Requires: Authentication

---

## Upload Endpoints

### Upload Image
**POST** `/upload/image`
- Requires: Authentication
- Content-Type: multipart/form-data

**Form Data:**
- `image`: Image file (JPEG, PNG, GIF, WebP)
- Max size: 5MB

**Response:**
```json
{
  "success": true,
  "message": "Image uploaded successfully",
  "data": {
    "filename": "image_1234567890_abc123.jpg",
    "url": "/uploads/image_1234567890_abc123.jpg",
    "size": 245678
  }
}
```

### Delete Image
**DELETE** `/upload/image/:filename`
- Requires: Authentication

---

## Admin Endpoints

All admin endpoints require Authentication + Admin Role.

### Get All Users
**GET** `/admin/users?page=1&limit=20`

### Get User by ID
**GET** `/admin/users/:id`

### Update User Role
**PUT** `/admin/users/:id/role`

**Body:**
```json
{
  "role": "admin"
}
```

### Delete User
**DELETE** `/admin/users/:id`

### Create Event
**POST** `/admin/events`

**Body:**
```json
{
  "title": "New Story Contest",
  "description": "Submit your favorite story...",
  "eventDate": "2025-12-25T00:00:00Z",
  "imageUrl": "/uploads/event.jpg",
  "eventType": "contest",
  "priority": "high"
}
```

### Update Event
**PUT** `/admin/events/:id`

### Delete Event
**DELETE** `/admin/events/:id`

### Get All Events
**GET** `/admin/events?active=true`

### Get Dashboard Statistics
**GET** `/admin/dashboard/stats`

**Response:**
```json
{
  "success": true,
  "data": {
    "stats": {
      "users": {
        "total": 150,
        "admins": 2,
        "recent": 25
      },
      "stories": {
        "total": 45,
        "published": 40,
        "draft": 5
      },
      "children": 200,
      "events": 5
    }
  }
}
```

---

## Error Responses

All errors follow this format:

```json
{
  "success": false,
  "message": "Error description",
  "errors": ["Additional error details"]
}
```

**Common Status Codes:**
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

---

## Data Models

### Age Groups
- `0-2`
- `3-5`
- `6-8`
- `9-12`
- `13+`

### Story Categories
- `adventure`
- `fantasy`
- `educational`
- `fairy-tale`
- `science`
- `animals`
- `friendship`
- `mystery`

### User Roles
- `user` (default)
- `admin`

### Event Types
- `announcement`
- `contest`
- `new-story`
- `special-event`

### Event Priority
- `low`
- `medium`
- `high`
