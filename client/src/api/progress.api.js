import axiosInstance from './axiosInstance';

// Update reading progress
export const updateProgress = async (progressData) => {
    try {
        const response = await axiosInstance.post('/progress/update', progressData);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to update progress' };
    }
};

// Mark story as complete
export const markStoryComplete = async (childId, storyId) => {
    try {
        const response = await axiosInstance.post('/progress/complete', {
            childId,
            storyId
        });
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to mark story as complete' };
    }
};

// Get child's reading progress
export const getChildProgress = async (childId) => {
    try {
        const response = await axiosInstance.get(`/progress/child/${childId}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to fetch child progress' };
    }
};

// Get child's progress statistics
export const getChildProgressStats = async (childId) => {
    try {
        const response = await axiosInstance.get(`/progress/child/${childId}/stats`);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to fetch progress statistics' };
    }
};
