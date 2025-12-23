// API Base URL
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

// Age Groups
export const AGE_GROUPS = [
    { value: '0-3', label: '0-3 years' },
    { value: '4-6', label: '4-6 years' },
    { value: '7-9', label: '7-9 years' },
    { value: '10-12', label: '10-12 years' },
];

// Reading Levels
export const READING_LEVELS = [
    { value: 'beginner', label: 'Beginner' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' },
];

// Genres
export const GENRES = [
    { value: 'adventure', label: 'Adventure', icon: '🗺️' },
    { value: 'fantasy', label: 'Fantasy', icon: '🧚' },
    { value: 'science', label: 'Science', icon: '🔬' },
    { value: 'animals', label: 'Animals', icon: '🦁' },
    { value: 'friendship', label: 'Friendship', icon: '🤝' },
    { value: 'mystery', label: 'Mystery', icon: '🔍' },
    { value: 'educational', label: 'Educational', icon: '📚' },
    { value: 'bedtime', label: 'Bedtime', icon: '🌙' },
];

// User Roles
export const USER_ROLES = {
    PARENT: 'parent',
    ADMIN: 'admin',
    CHILD: 'child',
};

// Local Storage Keys
export const STORAGE_KEYS = {
    AUTH_TOKEN: 'antigravity_auth_token',
    USER_DATA: 'antigravity_user_data',
    ACTIVE_CHILD: 'antigravity_active_child',
    THEME: 'antigravity_theme',
    BOOKMARKS: 'antigravity_bookmarks',
};

// Avatar Options
export const AVATAR_OPTIONS = [
    '🦊', '🐻', '🐼', '🐨', '🦁', '🐯', '🐸', '🐰',
    '🦄', '🐲', '🦖', '🐙', '🦋', '🐝', '🐞', '🦜',
];

// Animation Durations
export const ANIMATION = {
    FAST: 0.15,
    BASE: 0.25,
    SLOW: 0.35,
    PAGE_TURN: 0.5,
};

// Breakpoints
export const BREAKPOINTS = {
    SM: 640,
    MD: 768,
    LG: 1024,
    XL: 1280,
};

// Max File Sizes (in bytes)
export const MAX_FILE_SIZE = {
    IMAGE: 5 * 1024 * 1024, // 5MB
    AUDIO: 10 * 1024 * 1024, // 10MB
};

// Supported File Types
export const SUPPORTED_FILE_TYPES = {
    IMAGE: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
    AUDIO: ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/ogg'],
};
