// Export all API modules for easy importing
export * as authAPI from './auth.api';
export * as userAPI from './user.api';
export * as childAPI from './child.api';
export * as storyAPI from './story.api';
export * as progressAPI from './progress.api';
export * as bookmarkAPI from './bookmark.api';
export * as uploadAPI from './upload.api';
export * as adminAPI from './admin.api';

// Also export the axios instance
export { default as axiosInstance } from './axiosInstance';
