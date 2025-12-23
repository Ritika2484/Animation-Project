# Integration Gaps Analysis - Frontend & Backend

## Analysis Date: December 21, 2025

---

## MISSING FRONTEND API INTEGRATIONS

### 1. **Admin API (MISSING COMPLETELY)**
Backend Routes: `/api/admin/*`
Frontend API: **DOES NOT EXIST**

Missing endpoints:
- GET `/admin/users` - Get all users
- GET `/admin/users/:id` - Get user by ID
- PUT `/admin/users/:id/role` - Update user role
- DELETE `/admin/users/:id` - Delete user
- POST `/admin/events` - Create event
- PUT `/admin/events/:id` - Update event
- DELETE `/admin/events/:id` - Delete event
- GET `/admin/events` - Get all events
- GET `/admin/dashboard/stats` - Get dashboard statistics

**ACTION REQUIRED:** Create `client/src/api/admin.api.js`

---

### 2. **Progress API (MISSING COMPLETELY)**
Backend Routes: `/api/progress/*`
Frontend API: **DOES NOT EXIST**

Missing endpoints:
- POST `/progress/update` - Update reading progress
- POST `/progress/complete` - Mark story as complete
- GET `/progress/child/:childId` - Get child's progress
- GET `/progress/child/:childId/stats` - Get child statistics

**ACTION REQUIRED:** Create `client/src/api/progress.api.js`

---

### 3. **Bookmark API (MISSING COMPLETELY)**
Backend Routes: `/api/bookmark/*`
Frontend API: **DOES NOT EXIST**

Missing endpoints:
- POST `/bookmark/add` - Add bookmark
- DELETE `/bookmark/remove/:bookmarkId` - Remove bookmark
- GET `/bookmark/child/:childId` - Get child's bookmarks
- GET `/bookmark/check/:childId/:storyId` - Check if bookmarked

**ACTION REQUIRED:** Create `client/src/api/bookmark.api.js`

---

### 4. **User API (MISSING COMPLETELY)**
Backend Routes: `/api/user/*`
Frontend API: **DOES NOT EXIST**

Missing endpoints:
- GET `/user/profile` - Get user profile
- PUT `/user/profile` - Update profile
- PUT `/user/change-password` - Change password
- DELETE `/user/account` - Delete account
- GET `/user/stats` - Get user statistics

**ACTION REQUIRED:** Create `client/src/api/user.api.js`

---

## INCORRECT API ENDPOINT MAPPINGS

### 1. **Story API - Wrong Endpoints**
Frontend uses: `/stories/*`
Backend expects: `/story/*`

Issues:
- ❌ Frontend: `GET /stories` → Backend: `GET /story`
- ❌ Frontend: `GET /stories/:id` → Backend: `GET /story/:id`
- ❌ Frontend: `GET /stories/featured` → Backend: `GET /story/featured`
- ❌ Frontend: `POST /stories` → Backend: `POST /story`

**ACTION REQUIRED:** Fix all story API endpoints in `story.api.js`

---

### 2. **Child API - Wrong Endpoints**
Frontend uses: `/children/*`
Backend expects: `/child/*`

Issues:
- ❌ Frontend: `GET /children` → Backend: `GET /child`
- ❌ Frontend: `GET /children/:id` → Backend: `GET /child/:id`
- ❌ Frontend: `POST /children` → Backend: `POST /child`
- ❌ Frontend: `PUT /children/:id` → Backend: `PUT /child/:id`
- ❌ Frontend: `DELETE /children/:id` → Backend: `DELETE /child/:id`

**ACTION REQUIRED:** Fix all child API endpoints in `child.api.js`

---

### 3. **Auth API - Wrong Endpoints**
Frontend uses: `/auth/*` (correct base)
But some endpoints are wrong:

Issues:
- ❌ Frontend: `PUT /auth/profile` → Backend: `PUT /user/profile`
- ❌ Frontend: `PUT /auth/password` → Backend: `PUT /user/change-password`
- ✅ Frontend: `POST /auth/register` → Backend: `POST /auth/register` (CORRECT)
- ✅ Frontend: `POST /auth/login` → Backend: `POST /auth/login` (CORRECT)
- ✅ Frontend: `GET /auth/me` → Backend: `GET /auth/me` (CORRECT)
- ❌ Frontend: `POST /auth/logout` → Backend: `GET /auth/logout` (Wrong method)

**ACTION REQUIRED:** Fix auth API endpoints in `auth.api.js`

---

### 4. **Story API - Missing Backend Features**
Frontend has these but backend doesn't:
- ❌ `GET /stories/:id/pages` - Backend doesn't have separate pages endpoint
- ❌ `POST /stories/:id/progress` - Backend uses `/progress/update` instead
- ❌ `GET /stories/:id/progress` - Backend uses `/progress/child/:childId` instead
- ❌ `POST /stories/:id/bookmark` - Backend uses `/bookmark/add` instead
- ❌ `DELETE /stories/:id/bookmark` - Backend uses `/bookmark/remove/:id` instead
- ❌ `GET /stories/bookmarks` - Backend uses `/bookmark/child/:childId` instead

**ACTION REQUIRED:** Update story.api.js to use correct backend endpoints

---

### 5. **Upload API - Missing Backend Endpoint**
Frontend has:
- ❌ `POST /upload/multiple` - Backend doesn't support multiple file upload
- ❌ `DELETE /upload/file` - Backend uses `/upload/image/:filename` instead

**ACTION REQUIRED:** Update upload.api.js or add backend support

---

## MISSING BACKEND FEATURES

### 1. **Story Search Endpoint**
Backend has: `GET /story/search`
Frontend needs: Search functionality with query parameter

**STATUS:** Backend exists, frontend needs to use it correctly

---

### 2. **Story Categories Endpoint**
Backend has: `GET /story/category/:category`
Frontend needs: Filter by category

**STATUS:** Backend exists, frontend needs to use it correctly

---

### 3. **Story Recommendations**
Backend has: `GET /story/recommendations/:childId`
Frontend needs: Personalized recommendations

**STATUS:** Backend exists, frontend needs integration

---

### 4. **Featured Stories**
Backend has: `GET /story/featured`
Frontend has: `getFeaturedStories()` function

**STATUS:** Endpoint mismatch - needs fixing

---

## AUTHENTICATION ISSUES

### 1. **Token vs Session Mismatch**
Backend uses: **Session-based authentication** (cookies)
Frontend expects: **Token-based authentication** (JWT)

Issues:
- Frontend stores tokens in localStorage
- Backend doesn't return tokens, uses sessions
- Frontend sends Authorization header
- Backend expects session cookies

**ACTION REQUIRED:** 
- Option 1: Update frontend to use session-based auth (remove token storage)
- Option 2: Update backend to use JWT tokens
- **RECOMMENDED:** Update frontend to use sessions (backend already configured)

---

## SUMMARY OF REQUIRED ACTIONS

### HIGH PRIORITY (Breaking Issues)
1. ✅ Create missing API files:
   - `admin.api.js`
   - `progress.api.js`
   - `bookmark.api.js`
   - `user.api.js`

2. ✅ Fix endpoint mismatches:
   - `story.api.js` - Change `/stories` to `/story`
   - `child.api.js` - Change `/children` to `/child`
   - `auth.api.js` - Fix profile/password endpoints

3. ✅ Fix authentication mechanism:
   - Remove JWT token storage
   - Use session-based auth with credentials
   - Update axiosInstance to use `withCredentials: true`

### MEDIUM PRIORITY (Feature Gaps)
4. ✅ Integrate existing backend features:
   - Story search
   - Category filtering
   - Recommendations
   - Featured stories

5. ✅ Update story.api.js to use correct progress/bookmark endpoints

### LOW PRIORITY (Nice to Have)
6. ⚠️ Add missing backend endpoints:
   - Multiple file upload
   - Story pages endpoint (if needed separately)

---

## IMPLEMENTATION PLAN

### Phase 1: Fix Critical Issues (30 minutes)
1. Update `axiosInstance.js` for session-based auth
2. Fix `auth.api.js` endpoints
3. Fix `story.api.js` endpoints
4. Fix `child.api.js` endpoints

### Phase 2: Create Missing APIs (45 minutes)
1. Create `admin.api.js`
2. Create `progress.api.js`
3. Create `bookmark.api.js`
4. Create `user.api.js`

### Phase 3: Update Components (60 minutes)
1. Update AuthContext to use sessions
2. Update story components to use correct APIs
3. Update admin components to use admin API
4. Update bookmark components to use bookmark API
5. Update progress tracking to use progress API

### Phase 4: Testing (30 minutes)
1. Test authentication flow
2. Test story browsing and reading
3. Test admin features
4. Test bookmarks and progress

**TOTAL ESTIMATED TIME:** 2.5 - 3 hours

---

## DETAILED ENDPOINT MAPPING

### Backend → Frontend Mapping

| Backend Endpoint | Frontend Function | Status |
|-----------------|-------------------|--------|
| `POST /api/auth/register` | `register()` | ✅ Correct |
| `POST /api/auth/login` | `login()` | ✅ Correct |
| `GET /api/auth/logout` | `logout()` | ❌ Wrong method (POST→GET) |
| `GET /api/auth/me` | `getMe()` | ✅ Correct |
| `GET /api/user/profile` | N/A | ❌ Missing |
| `PUT /api/user/profile` | `updateProfile()` | ❌ Wrong endpoint |
| `PUT /api/user/change-password` | `changePassword()` | ❌ Wrong endpoint |
| `DELETE /api/user/account` | N/A | ❌ Missing |
| `GET /api/user/stats` | N/A | ❌ Missing |
| `POST /api/child` | `createChild()` | ❌ Wrong endpoint |
| `GET /api/child` | `getChildren()` | ❌ Wrong endpoint |
| `GET /api/child/:id` | `getChildById()` | ❌ Wrong endpoint |
| `PUT /api/child/:id` | `updateChild()` | ❌ Wrong endpoint |
| `DELETE /api/child/:id` | `deleteChild()` | ❌ Wrong endpoint |
| `GET /api/story/featured` | `getFeaturedStories()` | ❌ Wrong endpoint |
| `GET /api/story` | `getStories()` | ❌ Wrong endpoint |
| `GET /api/story/search` | N/A | ❌ Missing |
| `GET /api/story/category/:cat` | N/A | ❌ Missing |
| `GET /api/story/:id` | `getStoryById()` | ❌ Wrong endpoint |
| `GET /api/story/recommendations/:childId` | N/A | ❌ Missing |
| `POST /api/story` | `createStory()` | ❌ Wrong endpoint |
| `PUT /api/story/:id` | `updateStory()` | ❌ Wrong endpoint |
| `DELETE /api/story/:id` | `deleteStory()` | ❌ Wrong endpoint |
| `POST /api/progress/update` | N/A | ❌ Missing |
| `POST /api/progress/complete` | N/A | ❌ Missing |
| `GET /api/progress/child/:childId` | N/A | ❌ Missing |
| `GET /api/progress/child/:childId/stats` | N/A | ❌ Missing |
| `POST /api/bookmark/add` | N/A | ❌ Missing |
| `DELETE /api/bookmark/remove/:id` | N/A | ❌ Missing |
| `GET /api/bookmark/child/:childId` | N/A | ❌ Missing |
| `GET /api/bookmark/check/:childId/:storyId` | N/A | ❌ Missing |
| `POST /api/upload/image` | `uploadImage()` | ✅ Correct |
| `POST /api/upload/audio` | `uploadAudio()` | ✅ Correct |
| `DELETE /api/upload/image/:filename` | `deleteFile()` | ❌ Wrong endpoint |
| `GET /api/admin/users` | N/A | ❌ Missing |
| `GET /api/admin/users/:id` | N/A | ❌ Missing |
| `PUT /api/admin/users/:id/role` | N/A | ❌ Missing |
| `DELETE /api/admin/users/:id` | N/A | ❌ Missing |
| `POST /api/admin/events` | N/A | ❌ Missing |
| `PUT /api/admin/events/:id` | N/A | ❌ Missing |
| `DELETE /api/admin/events/:id` | N/A | ❌ Missing |
| `GET /api/admin/events` | N/A | ❌ Missing |
| `GET /api/admin/dashboard/stats` | N/A | ❌ Missing |

**Summary:**
- ✅ Correct: 5 endpoints
- ❌ Wrong/Missing: 40+ endpoints
- **Integration Coverage: ~11%**

---

## NEXT STEPS

1. Start with Phase 1 (Fix critical authentication and endpoint issues)
2. Create all missing API files
3. Update all components to use correct APIs
4. Test thoroughly
5. Document any remaining gaps

---

**This analysis identifies significant integration gaps that need immediate attention for the application to function properly.**
