import { createContext, useState, useEffect } from 'react';
import { getUserData, setUserData, removeAuthToken, removeUserData } from '@utils/storage';
import * as authApi from '@api/auth.api';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    // Initialize auth state from localStorage
    useEffect(() => {
        const initAuth = () => {
            const userData = getUserData();
            if (userData) {
                setUser(userData);
                setIsAuthenticated(true);
            }
            setLoading(false);
        };

        initAuth();
    }, []);

    // Login function
    const login = async (credentials) => {
        try {
            const response = await authApi.login(credentials);
            const userData = response.data?.user || response.user;
            setUser(userData);
            setIsAuthenticated(true);
            return { success: true, user: userData };
        } catch (error) {
            return { success: false, error: error.message || 'Login failed' };
        }
    };

    // Register function
    const register = async (userData) => {
        try {
            const response = await authApi.register(userData);
            const user = response.data?.user || response.user;
            setUser(user);
            setIsAuthenticated(true);
            return { success: true, user };
        } catch (error) {
            return { success: false, error: error.message || 'Registration failed' };
        }
    };

    // Logout function
    const logout = async () => {
        try {
            await authApi.logout();
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            setUser(null);
            setIsAuthenticated(false);
            removeAuthToken();
            removeUserData();
        }
    };

    // Update user data
    const updateUser = (userData) => {
        setUser(userData);
        setUserData(userData);
    };

    // Refresh user data from server
    const refreshUser = async () => {
        try {
            const response = await authApi.getMe();
            const userData = response.data?.user || response.user;
            setUser(userData);
            setIsAuthenticated(true);
            return { success: true };
        } catch (error) {
            setUser(null);
            setIsAuthenticated(false);
            return { success: false, error: error.message };
        }
    };

    const value = {
        user,
        loading,
        isAuthenticated,
        login,
        register,
        logout,
        updateUser,
        refreshUser,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
