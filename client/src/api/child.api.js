import axiosInstance from './axiosInstance';

// Get all children for current user
export const getChildren = async () => {
    try {
        const response = await axiosInstance.get('/child');
        // Backend returns { data: { childProfiles: [...] } }
        // Normalize to { data: { children: [...] } }
        return {
            ...response.data,
            data: {
                children: response.data.data?.childProfiles || []
            }
        };
    } catch (error) {
        throw error.response?.data || { message: 'Failed to fetch children' };
    }
};

// Get single child by ID
export const getChildById = async (childId) => {
    try {
        const response = await axiosInstance.get(`/child/${childId}`);
        // Backend returns { data: { childProfile: {...} } }
        // Normalize to { data: { child: {...} } }
        return {
            ...response.data,
            data: {
                child: response.data.data?.childProfile || null
            }
        };
    } catch (error) {
        throw error.response?.data || { message: 'Failed to fetch child' };
    }
};

// Create new child profile
export const createChild = async (childData) => {
    try {
        const response = await axiosInstance.post('/child', childData);
        // Backend returns { data: { childProfile: {...} } }
        // Normalize to { data: { child: {...} } }
        return {
            ...response.data,
            data: {
                child: response.data.data?.childProfile || null
            }
        };
    } catch (error) {
        throw error.response?.data || { message: 'Failed to create child profile' };
    }
};

// Update child profile
export const updateChild = async (childId, childData) => {
    try {
        const response = await axiosInstance.put(`/child/${childId}`, childData);
        // Backend returns { data: { childProfile: {...} } }
        // Normalize to { data: { child: {...} } }
        return {
            ...response.data,
            data: {
                child: response.data.data?.childProfile || null
            }
        };
    } catch (error) {
        throw error.response?.data || { message: 'Failed to update child profile' };
    }
};

// Delete child profile
export const deleteChild = async (childId) => {
    try {
        const response = await axiosInstance.delete(`/child/${childId}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to delete child profile' };
    }
};

// Get child's reading statistics
export const getChildStats = async (childId) => {
    try {
        const response = await axiosInstance.get(`/progress/child/${childId}/stats`);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to fetch child statistics' };
    }
};

// Get child's reading history
export const getChildHistory = async (childId) => {
    try {
        const response = await axiosInstance.get(`/progress/child/${childId}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to fetch reading history' };
    }
};
