# API Quick Reference Guide

## Import Pattern

```javascript
// Import all APIs
import { authAPI, userAPI, childAPI, storyAPI, progressAPI, bookmarkAPI, uploadAPI, adminAPI } from '@api';

// Or import specific functions
import { login, register, logout } from '@api/auth.api';
```

---

## Authentication API

```javascript
// Register
await authAPI.register({ username, email, password, firstName, lastName });

// Login
await authAPI.login({ email, password });

// Get current user
await authAPI.getMe();

// Logout
await authAPI.logout();
```

---

## User API

```javascript
// Get profile
await userAPI.getUserProfile();

// Update profile
await userAPI.updateProfile({ username, firstName, lastName, phoneNumber });

// Change password
await userAPI.changePassword({ oldPassword, newPassword });

// Delete account
await userAPI.deleteAccount();

// Get statistics
await userAPI.getUserStats();
```

---

## Child API

```javascript
// Get all children
await childAPI.getChildren();

// Get child by ID
await childAPI.getChildById(childId);

// Create child
await childAPI.createChild({ name, age, preferences });

// Update child
await childAPI.updateChild(childId, { name, age, preferences });

// Delete child
await childAPI.deleteChild(childId);

// Get child stats
await childAPI.getChildStats(childId);

// Get reading history
await childAPI.getChildHistory(childId);
```

---

## Story API

```javascript
// Get all stories
await storyAPI.getStories({ page: 1, limit: 10, ageGroup: '6-8', category: 'adventure' });

// Search stories
await storyAPI.searchStories('magic', page, limit);

// Get by category
await storyAPI.getStoriesByCategory('adventure', page, limit);

// Get story by ID
await storyAPI.getStoryById(storyId);

// Get featured stories
await storyAPI.getFeaturedStories();

// Get recommendations
await storyAPI.getRecommendations(childId, limit);

// Create story (admin)
await storyAPI.createStory(storyData);

// Update story (admin)
await storyAPI.updateStory(storyId, storyData);

// Delete story (admin)
await storyAPI.deleteStory(storyId);
```

---

## Progress API

```javascript
// Update progress
await progressAPI.updateProgress({ childId, storyId, progress, lastReadPosition });

// Mark complete
await progressAPI.markStoryComplete(childId, storyId);

// Get child progress
await progressAPI.getChildProgress(childId);

// Get progress stats
await progressAPI.getChildProgressStats(childId);
```

---

## Bookmark API

```javascript
// Add bookmark
await bookmarkAPI.addBookmark(childId, storyId, note);

// Remove bookmark
await bookmarkAPI.removeBookmark(bookmarkId);

// Get child bookmarks
await bookmarkAPI.getChildBookmarks(childId);

// Check if bookmarked
await bookmarkAPI.checkIfBookmarked(childId, storyId);
```

---

## Upload API

```javascript
// Upload image
await uploadAPI.uploadImage(file, (progress) => console.log(progress));

// Upload audio
await uploadAPI.uploadAudio(file, (progress) => console.log(progress));

// Upload multiple files
await uploadAPI.uploadMultipleFiles(files, 'image', (progress) => console.log(progress));

// Delete file
await uploadAPI.deleteFile(fileUrl);
```

---

## Admin API

```javascript
// Get all users
await adminAPI.getAllUsers(page, limit);

// Get user by ID
await adminAPI.getUserById(userId);

// Update user role
await adminAPI.updateUserRole(userId, 'admin');

// Delete user
await adminAPI.deleteUser(userId);

// Create event
await adminAPI.createEvent({ title, description, eventDate, eventType, priority });

// Update event
await adminAPI.updateEvent(eventId, eventData);

// Delete event
await adminAPI.deleteEvent(eventId);

// Get events
await adminAPI.getEvents(activeOnly);

// Get dashboard stats
await adminAPI.getDashboardStats();
```

---

## Error Handling Pattern

```javascript
try {
    const result = await storyAPI.getStories();
    // Handle success
} catch (error) {
    // error.message contains the error message
    // error.errors contains validation errors (if any)
    console.error(error.message);
}
```

---

## Response Format

All APIs return data in this format:

```javascript
{
    success: true,
    message: "Success message",
    data: {
        // Actual data here
    }
}
```

Error format:

```javascript
{
    success: false,
    message: "Error message",
    errors: ["Validation error 1", "Validation error 2"]
}
```
