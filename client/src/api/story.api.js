import axiosInstance from './axiosInstance';

// Get all stories with optional filters
export const getStories = async (filters = {}) => {
    try {
        const params = new URLSearchParams();
        if (filters.page) params.append('page', filters.page);
        if (filters.limit) params.append('limit', filters.limit);
        if (filters.ageGroup) params.append('ageGroup', filters.ageGroup);
        if (filters.readingLevel) params.append('readingLevel', filters.readingLevel);
        if (filters.category) params.append('category', filters.category);

        const response = await axiosInstance.get(`/story?${params.toString()}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to fetch stories' };
    }
};

// Search stories
export const searchStories = async (query, page = 1, limit = 10) => {
    try {
        const params = new URLSearchParams();
        params.append('q', query);
        params.append('page', page);
        params.append('limit', limit);

        const response = await axiosInstance.get(`/story/search?${params.toString()}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to search stories' };
    }
};

// Get stories by category
export const getStoriesByCategory = async (category, page = 1, limit = 10) => {
    try {
        const params = new URLSearchParams();
        params.append('page', page);
        params.append('limit', limit);

        const response = await axiosInstance.get(`/story/category/${category}?${params.toString()}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to fetch stories by category' };
    }
};

// Get single story by ID
export const getStoryById = async (storyId) => {
    try {
        const response = await axiosInstance.get(`/story/${storyId}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to fetch story' };
    }
};

// Get featured stories
export const getFeaturedStories = async () => {
    try {
        const response = await axiosInstance.get('/story/featured');
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to fetch featured stories' };
    }
};

// Get story recommendations for a child
export const getRecommendations = async (childId, limit = 10) => {
    try {
        const params = new URLSearchParams();
        params.append('limit', limit);

        const response = await axiosInstance.get(`/story/recommendations/${childId}?${params.toString()}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to fetch recommendations' };
    }
};

// Create new story (admin)
export const createStory = async (storyData) => {
    try {
        const response = await axiosInstance.post('/story', storyData);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to create story' };
    }
};

// Update story (admin)
export const updateStory = async (storyId, storyData) => {
    try {
        const response = await axiosInstance.put(`/story/${storyId}`, storyData);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to update story' };
    }
};

// Delete story (admin)
export const deleteStory = async (storyId) => {
    try {
        const response = await axiosInstance.delete(`/story/${storyId}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to delete story' };
    }
};
