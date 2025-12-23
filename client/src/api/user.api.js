import axiosInstance from './axiosInstance';
import { setUserData } from '@utils/storage';

// Get user profile
export const getUserProfile = async () => {
    try {
        const response = await axiosInstance.get('/user/profile');
        if (response.data.data?.user) {
            setUserData(response.data.data.user);
        }
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to get user profile' };
    }
};

// Update user profile
export const updateProfile = async (userData) => {
    try {
        const response = await axiosInstance.put('/user/profile', userData);
        if (response.data.data?.user) {
            setUserData(response.data.data.user);
        }
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to update profile' };
    }
};

// Change password
export const changePassword = async (passwordData) => {
    try {
        const response = await axiosInstance.put('/user/change-password', passwordData);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to change password' };
    }
};

// Delete user account
export const deleteAccount = async () => {
    try {
        const response = await axiosInstance.delete('/user/account');
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to delete account' };
    }
};

// Get user statistics
export const getUserStats = async () => {
    try {
        const response = await axiosInstance.get('/user/stats');
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to get user statistics' };
    }
};
