import validator from 'validator';

/**
 * Validate email format
 * @param {String} email - Email to validate
 * @returns {Boolean}
 */
export const isValidEmail = (email) => {
    return validator.isEmail(email);
};

/**
 * Validate password strength
 * @param {String} password - Password to validate
 * @returns {Object} { valid: Boolean, message: String }
 */
export const validatePassword = (password) => {
    if (!password || password.length < 6) {
        return { valid: false, message: 'Password must be at least 6 characters long' };
    }
    return { valid: true, message: 'Password is valid' };
};

/**
 * Sanitize user input
 * @param {String} input - Input to sanitize
 * @returns {String} Sanitized input
 */
export const sanitizeInput = (input) => {
    if (typeof input !== 'string') return input;
    return validator.escape(input.trim());
};

/**
 * Generate unique filename
 * @param {String} originalName - Original filename
 * @returns {String} Unique filename with timestamp
 */
export const generateUniqueFilename = (originalName) => {
    const timestamp = Date.now();
    const randomString = Math.random().toString(36).substring(2, 8);
    const extension = originalName.split('.').pop();
    const nameWithoutExt = originalName.split('.').slice(0, -1).join('.');
    const sanitizedName = nameWithoutExt.replace(/[^a-zA-Z0-9]/g, '_');
    return `${sanitizedName}_${timestamp}_${randomString}.${extension}`;
};

/**
 * Format date to readable string
 * @param {Date} date - Date object
 * @returns {String} Formatted date string
 */
export const formatDate = (date) => {
    if (!date) return '';
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
};

/**
 * Calculate reading time based on word count
 * @param {String} content - Text content
 * @returns {Number} Estimated reading time in minutes
 */
export const calculateReadingTime = (content) => {
    if (!content) return 0;
    const wordsPerMinute = 200;
    const wordCount = content.trim().split(/\s+/).length;
    return Math.ceil(wordCount / wordsPerMinute);
};

/**
 * Paginate array
 * @param {Array} array - Array to paginate
 * @param {Number} page - Page number (1-indexed)
 * @param {Number} limit - Items per page
 * @returns {Object} { data, page, limit, total }
 */
export const paginate = (array, page = 1, limit = 10) => {
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    return {
        data: array.slice(startIndex, endIndex),
        page,
        limit,
        total: array.length,
    };
};

/**
 * Check if user is adult (18+)
 * @param {Date} birthDate - Birth date
 * @returns {Boolean}
 */
export const isAdult = (birthDate) => {
    const today = new Date();
    const birth = new Date(birthDate);
    const age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        return age - 1 >= 18;
    }
    return age >= 18;
};

/**
 * Get age group from age
 * @param {Number} age - Age in years
 * @returns {String} Age group category
 */
export const getAgeGroup = (age) => {
    if (age < 3) return '0-2';
    if (age <= 5) return '3-5';
    if (age <= 8) return '6-8';
    if (age <= 12) return '9-12';
    return '13+';
};
