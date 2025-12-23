# Story App Backend - Session-Only Authentication

## Authentication Method

This backend uses **Express Session** for authentication. No JWT tokens are used.

## How It Works

1. **Register/Login**: User credentials are validated and a session is created
2. **Session Storage**: Session data is stored server-side with a session ID cookie sent to client
3. **Authentication**: Subsequent requests include the session cookie automatically
4. **Logout**: Session is destroyed and cookie is cleared

## Session Configuration

Located in `app.js`:
```javascript
session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
    secure: process.env.NODE_ENV === 'production' // HTTPS only in production
  }
})
```

## Testing Authentication

### 1. Register
```bash
POST http://localhost:3000/api/auth/register
Content-Type: application/json

{
  "username": "testuser",
  "email": "test@example.com",
  "password": "password123"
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
      "username": "testuser",
      "email": "test@example.com",
      "role": "user"
    }
  }
}
```

**Note:** Session cookie is automatically set in response headers.

### 2. Login
```bash
POST http://localhost:3000/api/auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}
```

### 3. Access Protected Routes

The session cookie is automatically included in subsequent requests by the browser/client.

```bash
GET http://localhost:3000/api/auth/me
# Cookie is sent automatically
```

### 4. Logout
```bash
GET http://localhost:3000/api/auth/logout
```

## Using with Frontend

### Browser/Web App
Session cookies work automatically. No special handling needed.

```javascript
// Login
const response = await fetch('http://localhost:3000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  credentials: 'include', // Important: include cookies
  body: JSON.stringify({ email, password })
});

// Subsequent requests
const user = await fetch('http://localhost:3000/api/auth/me', {
  credentials: 'include' // Include session cookie
});
```

### Important: CORS Configuration

Make sure your frontend URL is allowed in CORS settings (`app.js`):

```javascript
cors({
  origin: 'http://localhost:5173', // Your frontend URL
  credentials: true // Allow cookies
})
```

## Session Storage Options

### Current: Memory Store (Development Only)
- Sessions stored in server memory
- **Warning:** Sessions lost on server restart
- Not suitable for production

### Production: Use a Session Store

Install a session store like `connect-mongo`:

```bash
npm install connect-mongo
```

Update `app.js`:
```javascript
import MongoStore from 'connect-mongo';

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: process.env.MONGO_URI,
    touchAfter: 24 * 3600 // Lazy session update
  }),
  cookie: {
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000,
    secure: process.env.NODE_ENV === 'production'
  }
}));
```

## Security Best Practices

1. **HTTPS in Production**: Set `cookie.secure = true`
2. **Strong Session Secret**: Use a long random string
3. **HttpOnly Cookies**: Prevents XSS attacks (already enabled)
4. **SameSite Attribute**: Add to prevent CSRF
   ```javascript
   cookie: {
     httpOnly: true,
     secure: true,
     sameSite: 'strict'
   }
   ```
5. **Session Timeout**: Already set to 24 hours
6. **Regenerate Session**: On login to prevent session fixation
   ```javascript
   req.session.regenerate((err) => {
     // Set session data
   });
   ```

## Advantages of Session-Only Auth

✅ **Simpler**: No token management needed
✅ **Automatic**: Browsers handle cookies automatically
✅ **Secure**: HttpOnly cookies can't be accessed by JavaScript
✅ **Server Control**: Can invalidate sessions server-side
✅ **No Token Expiry Issues**: Session managed server-side

## Limitations

⚠️ **Mobile Apps**: Sessions work but require cookie handling
⚠️ **Microservices**: Harder to scale across multiple services
⚠️ **Cross-Domain**: Cookies don't work well across different domains

## Environment Variables

Required in `.env`:
```env
SESSION_SECRET=your-super-secret-session-key-change-in-production
```

**Production:** Generate a strong random secret:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```
