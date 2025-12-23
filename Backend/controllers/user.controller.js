import { successResponse, errorResponse } from "../utils/response.js";
import { getUserWithChildren, updateUserProfile, changeUserPassword, getUserStats } from "../services/user.service.js";
import User from "../models/User.js";

/**
 * Get user profile
 */
export const getUserProfile = async (req, res) => {
    try {
        const user = await getUserWithChildren(req.user.id);

        if (!user) {
            return errorResponse(res, 404, "User not found");
        }

        return successResponse(res, 200, "Profile retrieved successfully", { user });
    } catch (error) {
        console.error("GET PROFILE ERROR:", error);
        return errorResponse(res, 500, "Error retrieving profile");
    }
};

/**
 * Update user profile
 */
export const updateProfile = async (req, res) => {
    try {
        const { username, firstName, lastName, phoneNumber } = req.body;

        const updateData = {};
        if (username) updateData.username = username;
        if (firstName) updateData.firstName = firstName;
        if (lastName) updateData.lastName = lastName;
        if (phoneNumber) updateData.phoneNumber = phoneNumber;

        const user = await updateUserProfile(req.user.id, updateData);

        return successResponse(res, 200, "Profile updated successfully", { user });
    } catch (error) {
        console.error("UPDATE PROFILE ERROR:", error);
        return errorResponse(res, 500, "Error updating profile");
    }
};

/**
 * Change password
 */
export const changePassword = async (req, res) => {
    try {
        const { oldPassword, newPassword } = req.body;

        if (!oldPassword || !newPassword) {
            return errorResponse(res, 400, "Old password and new password are required");
        }

        if (newPassword.length < 6) {
            return errorResponse(res, 400, "New password must be at least 6 characters long");
        }

        await changeUserPassword(req.user.id, oldPassword, newPassword);

        return successResponse(res, 200, "Password changed successfully");
    } catch (error) {
        console.error("CHANGE PASSWORD ERROR:", error);
        if (error.message === "Current password is incorrect") {
            return errorResponse(res, 400, error.message);
        }
        return errorResponse(res, 500, "Error changing password");
    }
};

/**
 * Delete user account
 */
export const deleteAccount = async (req, res) => {
    try {
        await User.findByIdAndDelete(req.user.id);

        // Destroy session
        req.session.destroy();

        return successResponse(res, 200, "Account deleted successfully");
    } catch (error) {
        console.error("DELETE ACCOUNT ERROR:", error);
        return errorResponse(res, 500, "Error deleting account");
    }
};

/**
 * Get user statistics
 */
export const getStats = async (req, res) => {
    try {
        const stats = await getUserStats(req.user.id);
        return successResponse(res, 200, "Statistics retrieved successfully", { stats });
    } catch (error) {
        console.error("GET STATS ERROR:", error);
        return errorResponse(res, 500, "Error retrieving statistics");
    }
};
