import axiosInstance from './axiosInstance';
import { setUserData, removeUserData } from '@utils/storage';

// Register new user
export const register = async (userData) => {
    try {
        const response = await axiosInstance.post('/auth/register', userData);
        if (response.data.data?.user) {
            setUserData(response.data.data.user);
        }
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Registration failed' };
    }
};

// Login user
export const login = async (credentials) => {
    try {
        const response = await axiosInstance.post('/auth/login', credentials);
        if (response.data.data?.user) {
            setUserData(response.data.data.user);
        }
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Login failed' };
    }
};

// Logout user
export const logout = async () => {
    try {
        await axiosInstance.get('/auth/logout'); // Changed from POST to GET
    } catch (error) {
        console.error('Logout error:', error);
    } finally {
        removeUserData();
    }
};

// Get current user
export const getMe = async () => {
    try {
        const response = await axiosInstance.get('/auth/me');
        if (response.data.data?.user) {
            setUserData(response.data.data.user);
        }
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to get user data' };
    }
};
