import { STORAGE_KEYS } from './constants';

// Get item from localStorage
export const getStorageItem = (key) => {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
    } catch (error) {
        console.error(`Error getting ${key} from localStorage:`, error);
        return null;
    }
};

// Set item in localStorage
export const setStorageItem = (key, value) => {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        console.error(`Error setting ${key} in localStorage:`, error);
        return false;
    }
};

// Remove item from localStorage
export const removeStorageItem = (key) => {
    try {
        localStorage.removeItem(key);
        return true;
    } catch (error) {
        console.error(`Error removing ${key} from localStorage:`, error);
        return false;
    }
};

// Clear all app data from localStorage
export const clearStorage = () => {
    try {
        Object.values(STORAGE_KEYS).forEach((key) => {
            localStorage.removeItem(key);
        });
        return true;
    } catch (error) {
        console.error('Error clearing localStorage:', error);
        return false;
    }
};

// Auth-specific helpers
export const getAuthToken = () => getStorageItem(STORAGE_KEYS.AUTH_TOKEN);
export const setAuthToken = (token) => setStorageItem(STORAGE_KEYS.AUTH_TOKEN, token);
export const removeAuthToken = () => removeStorageItem(STORAGE_KEYS.AUTH_TOKEN);

export const getUserData = () => getStorageItem(STORAGE_KEYS.USER_DATA);
export const setUserData = (data) => setStorageItem(STORAGE_KEYS.USER_DATA, data);
export const removeUserData = () => removeStorageItem(STORAGE_KEYS.USER_DATA);

// Theme helpers
export const getTheme = () => getStorageItem(STORAGE_KEYS.THEME) || 'light';
export const setTheme = (theme) => {
    setStorageItem(STORAGE_KEYS.THEME, theme);
    document.documentElement.setAttribute('data-theme', theme);
};
