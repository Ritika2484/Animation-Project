import User from '../models/User.js';
import ChildProfile from '../models/ChildProfile.js';
import StoryProgress from '../models/StoryProgress.js';
import bcrypt from 'bcryptjs';

/**
 * Get user profile with child profiles
 * @param {String} userId - User ID
 * @returns {Object} User with populated child profiles
 */
export const getUserWithChildren = async (userId) => {
    const user = await User.findById(userId)
        .populate('childProfiles')
        .select('-password');

    return user;
};

/**
 * Update user profile
 * @param {String} userId - User ID
 * @param {Object} updateData - Data to update
 * @returns {Object} Updated user
 */
export const updateUserProfile = async (userId, updateData) => {
    // Remove sensitive fields that shouldn't be updated this way
    const { password, role, email, ...safeData } = updateData;

    const user = await User.findByIdAndUpdate(
        userId,
        { $set: safeData },
        { new: true, runValidators: true }
    ).select('-password');

    return user;
};

/**
 * Change user password
 * @param {String} userId - User ID
 * @param {String} oldPassword - Current password
 * @param {String} newPassword - New password
 * @returns {Boolean} Success status
 */
export const changeUserPassword = async (userId, oldPassword, newPassword) => {
    const user = await User.findById(userId).select('+password');

    if (!user) {
        throw new Error('User not found');
    }

    // Verify old password
    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
        throw new Error('Current password is incorrect');
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    await user.save();

    return true;
};

/**
 * Get user statistics
 * @param {String} userId - User ID
 * @returns {Object} User statistics
 */
export const getUserStats = async (userId) => {
    const user = await User.findById(userId).populate('childProfiles');

    if (!user) {
        throw new Error('User not found');
    }

    const childIds = user.childProfiles.map(child => child._id);

    // Get total stories read
    const completedStories = await StoryProgress.countDocuments({
        childProfile: { $in: childIds },
        isCompleted: true,
    });

    // Get in-progress stories
    const inProgressStories = await StoryProgress.countDocuments({
        childProfile: { $in: childIds },
        isCompleted: false,
        progress: { $gt: 0 },
    });

    return {
        totalChildren: user.childProfiles.length,
        completedStories,
        inProgressStories,
    };
};
