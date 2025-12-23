import { errorResponse } from '../utils/response.js';
import User from '../models/User.js';

/**
 * Middleware to check if user is authenticated via session
 */
export const isAuthenticated = async (req, res, next) => {
    try {
        // Check session
        if (!req.session || !req.session.user) {
            return errorResponse(res, 401, 'Not authenticated. Please login.');
        }

        const userId = req.session.user.id;

        // Fetch user and attach to request
        const user = await User.findById(userId).select('-password');

        if (!user) {
            return errorResponse(res, 404, 'User not found');
        }

        req.user = user;
        next();
    } catch (error) {
        console.error('Auth Middleware Error:', error);
        return errorResponse(res, 500, 'Authentication error');
    }
};

/**
 * Optional authentication - doesn't block if not authenticated
 */
export const optionalAuth = async (req, res, next) => {
    try {
        if (req.session && req.session.user) {
            const userId = req.session.user.id;
            const user = await User.findById(userId).select('-password');
            if (user) {
                req.user = user;
            }
        }
        next();
    } catch (error) {
        next();
    }
};
