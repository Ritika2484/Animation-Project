import { errorResponse } from '../utils/response.js';

/**
 * Middleware to check if authenticated user has admin role
 * Must be used after isAuthenticated middleware
 */
export const isAdmin = (req, res, next) => {
    if (!req.user) {
        return errorResponse(res, 401, 'Authentication required');
    }

    if (req.user.role !== 'admin') {
        return errorResponse(res, 403, 'Access denied. Admin privileges required.');
    }

    next();
};
