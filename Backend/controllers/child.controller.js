import ChildProfile from "../models/ChildProfile.js";
import User from "../models/User.js";
import { successResponse, errorResponse } from "../utils/response.js";
import { getAgeGroup } from "../utils/helpers.js";

/**
 * Create child profile
 */
export const createChildProfile = async (req, res) => {
    try {
        const { name, age, preferences } = req.body;

        if (!name || !age) {
            return errorResponse(res, 400, "Name and age are required");
        }

        // Auto-calculate age group
        const ageGroup = getAgeGroup(age);

        const childProfile = await ChildProfile.create({
            name,
            age,
            parentUser: req.user.id,
            preferences: {
                ...preferences,
                ageGroup,
            },
        });

        // Add to user's childProfiles array
        await User.findByIdAndUpdate(req.user.id, {
            $push: { childProfiles: childProfile._id },
        });

        return successResponse(res, 201, "Child profile created successfully", { childProfile });
    } catch (error) {
        console.error("CREATE CHILD PROFILE ERROR:", error);
        return errorResponse(res, 500, "Error creating child profile");
    }
};

/**
 * Get all child profiles for logged-in user
 */
export const getChildProfiles = async (req, res) => {
    try {
        const childProfiles = await ChildProfile.find({
            parentUser: req.user.id,
            isActive: true,
        }).sort({ createdAt: -1 });

        return successResponse(res, 200, "Child profiles retrieved successfully", { childProfiles });
    } catch (error) {
        console.error("GET CHILD PROFILES ERROR:", error);
        return errorResponse(res, 500, "Error retrieving child profiles");
    }
};

/**
 * Get child profile by ID
 */
export const getChildProfileById = async (req, res) => {
    try {
        const { id } = req.params;

        const childProfile = await ChildProfile.findOne({
            _id: id,
            parentUser: req.user.id,
        });

        if (!childProfile) {
            return errorResponse(res, 404, "Child profile not found");
        }

        return successResponse(res, 200, "Child profile retrieved successfully", { childProfile });
    } catch (error) {
        console.error("GET CHILD PROFILE ERROR:", error);
        return errorResponse(res, 500, "Error retrieving child profile");
    }
};

/**
 * Update child profile
 */
export const updateChildProfile = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, age, preferences, avatar } = req.body;

        const childProfile = await ChildProfile.findOne({
            _id: id,
            parentUser: req.user.id,
        });

        if (!childProfile) {
            return errorResponse(res, 404, "Child profile not found");
        }

        // Update fields
        if (name) childProfile.name = name;
        if (age) {
            childProfile.age = age;
            // Update age group if age changes
            if (!preferences?.ageGroup) {
                childProfile.preferences.ageGroup = getAgeGroup(age);
            }
        }
        if (preferences) {
            childProfile.preferences = { ...childProfile.preferences, ...preferences };
        }
        if (avatar) childProfile.avatar = avatar;

        await childProfile.save();

        return successResponse(res, 200, "Child profile updated successfully", { childProfile });
    } catch (error) {
        console.error("UPDATE CHILD PROFILE ERROR:", error);
        return errorResponse(res, 500, "Error updating child profile");
    }
};

/**
 * Delete child profile
 */
export const deleteChildProfile = async (req, res) => {
    try {
        const { id } = req.params;

        const childProfile = await ChildProfile.findOne({
            _id: id,
            parentUser: req.user.id,
        });

        if (!childProfile) {
            return errorResponse(res, 404, "Child profile not found");
        }

        // Soft delete
        childProfile.isActive = false;
        await childProfile.save();

        // Remove from user's childProfiles array
        await User.findByIdAndUpdate(req.user.id, {
            $pull: { childProfiles: id },
        });

        return successResponse(res, 200, "Child profile deleted successfully");
    } catch (error) {
        console.error("DELETE CHILD PROFILE ERROR:", error);
        return errorResponse(res, 500, "Error deleting child profile");
    }
};
