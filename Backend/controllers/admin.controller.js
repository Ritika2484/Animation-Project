import User from "../models/User.js";
import Event from "../models/Event.js";
import Story from "../models/Story.js";
import ChildProfile from "../models/ChildProfile.js";
import { successResponse, errorResponse, paginatedResponse } from "../utils/response.js";

/**
 * Get all users (Admin only)
 */
export const getAllUsers = async (req, res) => {
    try {
        const { page = 1, limit = 20 } = req.query;
        const skip = (page - 1) * limit;

        const users = await User.find()
            .select('-password')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(parseInt(limit));

        const total = await User.countDocuments();

        return paginatedResponse(
            res,
            200,
            "Users retrieved successfully",
            users,
            parseInt(page),
            parseInt(limit),
            total
        );
    } catch (error) {
        console.error("GET ALL USERS ERROR:", error);
        return errorResponse(res, 500, "Error retrieving users");
    }
};

/**
 * Get user by ID (Admin only)
 */
export const getUserById = async (req, res) => {
    try {
        const { id } = req.params;

        const user = await User.findById(id)
            .populate('childProfiles')
            .select('-password');

        if (!user) {
            return errorResponse(res, 404, "User not found");
        }

        return successResponse(res, 200, "User retrieved successfully", { user });
    } catch (error) {
        console.error("GET USER ERROR:", error);
        return errorResponse(res, 500, "Error retrieving user");
    }
};

/**
 * Update user role (Admin only)
 */
export const updateUserRole = async (req, res) => {
    try {
        const { id } = req.params;
        const { role } = req.body;

        if (!role || !['user', 'admin'].includes(role)) {
            return errorResponse(res, 400, "Valid role is required (user or admin)");
        }

        const user = await User.findByIdAndUpdate(
            id,
            { role },
            { new: true }
        ).select('-password');

        if (!user) {
            return errorResponse(res, 404, "User not found");
        }

        return successResponse(res, 200, "User role updated successfully", { user });
    } catch (error) {
        console.error("UPDATE USER ROLE ERROR:", error);
        return errorResponse(res, 500, "Error updating user role");
    }
};

/**
 * Delete user (Admin only)
 */
export const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        // Prevent admin from deleting themselves
        if (id === req.user.id) {
            return errorResponse(res, 400, "You cannot delete your own account");
        }

        const user = await User.findByIdAndDelete(id);

        if (!user) {
            return errorResponse(res, 404, "User not found");
        }

        return successResponse(res, 200, "User deleted successfully");
    } catch (error) {
        console.error("DELETE USER ERROR:", error);
        return errorResponse(res, 500, "Error deleting user");
    }
};

/**
 * Create event (Admin only)
 */
export const createEvent = async (req, res) => {
    try {
        const { title, description, eventDate, imageUrl, eventType, priority } = req.body;

        if (!title || !description || !eventDate) {
            return errorResponse(res, 400, "Title, description, and event date are required");
        }

        const event = await Event.create({
            title,
            description,
            eventDate,
            imageUrl,
            eventType: eventType || "announcement",
            priority: priority || "medium",
            createdBy: req.user.id,
        });

        return successResponse(res, 201, "Event created successfully", { event });
    } catch (error) {
        console.error("CREATE EVENT ERROR:", error);
        return errorResponse(res, 500, "Error creating event");
    }
};

/**
 * Update event (Admin only)
 */
export const updateEvent = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;

        const event = await Event.findByIdAndUpdate(
            id,
            { $set: updateData },
            { new: true, runValidators: true }
        );

        if (!event) {
            return errorResponse(res, 404, "Event not found");
        }

        return successResponse(res, 200, "Event updated successfully", { event });
    } catch (error) {
        console.error("UPDATE EVENT ERROR:", error);
        return errorResponse(res, 500, "Error updating event");
    }
};

/**
 * Delete event (Admin only)
 */
export const deleteEvent = async (req, res) => {
    try {
        const { id } = req.params;

        const event = await Event.findByIdAndDelete(id);

        if (!event) {
            return errorResponse(res, 404, "Event not found");
        }

        return successResponse(res, 200, "Event deleted successfully");
    } catch (error) {
        console.error("DELETE EVENT ERROR:", error);
        return errorResponse(res, 500, "Error deleting event");
    }
};

/**
 * Get all events
 */
export const getEvents = async (req, res) => {
    try {
        const { active } = req.query;

        const query = {};
        if (active !== undefined) {
            query.isActive = active === 'true';
        }

        const events = await Event.find(query)
            .sort({ eventDate: -1 })
            .populate('createdBy', 'username email');

        return successResponse(res, 200, "Events retrieved successfully", { events });
    } catch (error) {
        console.error("GET EVENTS ERROR:", error);
        return errorResponse(res, 500, "Error retrieving events");
    }
};

/**
 * Get dashboard statistics (Admin only)
 */
export const getDashboardStats = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalAdmins = await User.countDocuments({ role: 'admin' });
        const totalStories = await Story.countDocuments();
        const publishedStories = await Story.countDocuments({ isPublished: true });
        const totalChildren = await ChildProfile.countDocuments({ isActive: true });
        const totalEvents = await Event.countDocuments({ isActive: true });

        // Get recent users (last 30 days)
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        const recentUsers = await User.countDocuments({
            createdAt: { $gte: thirtyDaysAgo },
        });

        const stats = {
            users: {
                total: totalUsers,
                admins: totalAdmins,
                recent: recentUsers,
            },
            stories: {
                total: totalStories,
                published: publishedStories,
                draft: totalStories - publishedStories,
            },
            children: totalChildren,
            events: totalEvents,
        };

        return successResponse(res, 200, "Dashboard statistics retrieved successfully", { stats });
    } catch (error) {
        console.error("GET DASHBOARD STATS ERROR:", error);
        return errorResponse(res, 500, "Error retrieving dashboard statistics");
    }
};
