import axiosInstance from './axiosInstance';

// ==================== USER MANAGEMENT ====================

// Get all users (paginated)
export const getAllUsers = async (page = 1, limit = 20) => {
    try {
        const params = new URLSearchParams();
        params.append('page', page);
        params.append('limit', limit);

        const response = await axiosInstance.get(`/admin/users?${params.toString()}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to fetch users' };
    }
};

// Get user by ID
export const getUserById = async (userId) => {
    try {
        const response = await axiosInstance.get(`/admin/users/${userId}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to fetch user' };
    }
};

// Update user role
export const updateUserRole = async (userId, role) => {
    try {
        const response = await axiosInstance.put(`/admin/users/${userId}/role`, { role });
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to update user role' };
    }
};

// Delete user
export const deleteUser = async (userId) => {
    try {
        const response = await axiosInstance.delete(`/admin/users/${userId}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to delete user' };
    }
};

// ==================== EVENT MANAGEMENT ====================

// Create event
export const createEvent = async (eventData) => {
    try {
        const response = await axiosInstance.post('/admin/events', eventData);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to create event' };
    }
};

// Update event
export const updateEvent = async (eventId, eventData) => {
    try {
        const response = await axiosInstance.put(`/admin/events/${eventId}`, eventData);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to update event' };
    }
};

// Delete event
export const deleteEvent = async (eventId) => {
    try {
        const response = await axiosInstance.delete(`/admin/events/${eventId}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to delete event' };
    }
};

// Get all events
export const getEvents = async (activeOnly = false) => {
    try {
        const params = new URLSearchParams();
        if (activeOnly) params.append('active', 'true');

        const response = await axiosInstance.get(`/admin/events?${params.toString()}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to fetch events' };
    }
};

// ==================== DASHBOARD ====================

// Get dashboard statistics
export const getDashboardStats = async () => {
    try {
        const response = await axiosInstance.get('/admin/dashboard/stats');
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to fetch dashboard statistics' };
    }
};
