import axiosInstance from './axiosInstance';

// Add bookmark
export const addBookmark = async (childId, storyId, note = '') => {
    try {
        const response = await axiosInstance.post('/bookmark/add', {
            childId,
            storyId,
            note
        });
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to add bookmark' };
    }
};

// Remove bookmark
export const removeBookmark = async (bookmarkId) => {
    try {
        const response = await axiosInstance.delete(`/bookmark/remove/${bookmarkId}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to remove bookmark' };
    }
};

// Get child's bookmarks
export const getChildBookmarks = async (childId) => {
    try {
        const response = await axiosInstance.get(`/bookmark/child/${childId}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to fetch bookmarks' };
    }
};

// Check if story is bookmarked
export const checkIfBookmarked = async (childId, storyId) => {
    try {
        const response = await axiosInstance.get(`/bookmark/check/${childId}/${storyId}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to check bookmark status' };
    }
};
