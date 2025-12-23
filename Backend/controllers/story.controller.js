import Story from "../models/Story.js";
import { successResponse, errorResponse, paginatedResponse } from "../utils/response.js";
import { getPaginatedStories, searchStories, getRecommendedStories, updateStoryDuration } from "../services/story.service.js";

/**
 * Get all stories (with pagination and filters)
 */
export const getAllStories = async (req, res) => {
    try {
        const { page = 1, limit = 10, category, ageGroup, readingLevel } = req.query;

        const filters = {};
        if (category) filters.category = category;
        if (ageGroup) filters.ageGroup = ageGroup;
        if (readingLevel) filters.readingLevel = readingLevel;

        const { stories, total } = await getPaginatedStories(
            filters,
            parseInt(page),
            parseInt(limit)
        );

        return paginatedResponse(
            res,
            200,
            "Stories retrieved successfully",
            stories,
            parseInt(page),
            parseInt(limit),
            total
        );
    } catch (error) {
        console.error("GET ALL STORIES ERROR:", error);
        return errorResponse(res, 500, "Error retrieving stories");
    }
};

/**
 * Get story by ID
 */
export const getStoryById = async (req, res) => {
    try {
        const { id } = req.params;

        const story = await Story.findById(id);

        if (!story) {
            return errorResponse(res, 404, "Story not found");
        }

        // Increment views
        await story.incrementViews();

        return successResponse(res, 200, "Story retrieved successfully", { story });
    } catch (error) {
        console.error("GET STORY ERROR:", error);
        return errorResponse(res, 500, "Error retrieving story");
    }
};

/**
 * Create story (Admin only)
 */
export const createStory = async (req, res) => {
    try {
        const { title, description, content, pages, coverImage, ageGroup, readingLevel, category, tags, author } = req.body;

        if (!title || !description || !ageGroup || !category || !readingLevel) {
            return errorResponse(res, 400, "Title, description, age group, reading level, and category are required");
        }

        if ((!content) && (!pages || pages.length === 0)) {
            return errorResponse(res, 400, "Story content or pages are required");
        }

        const story = await Story.create({
            title,
            description,
            content,
            pages,
            coverImage,
            ageGroup,
            readingLevel,
            category,
            tags: tags || [],
            author: author || "Anonymous",
            createdBy: req.user.id,
        });

        // Calculate and update duration
        await updateStoryDuration(story._id);

        return successResponse(res, 201, "Story created successfully", { story });
    } catch (error) {
        console.error("CREATE STORY ERROR:", error);
        return errorResponse(res, 500, "Error creating story");
    }
};

/**
 * Update story (Admin only)
 */
export const updateStory = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;

        const story = await Story.findByIdAndUpdate(
            id,
            { $set: updateData },
            { new: true, runValidators: true }
        );

        if (!story) {
            return errorResponse(res, 404, "Story not found");
        }

        // Recalculate duration if content changed
        if (updateData.content || updateData.pages) {
            await updateStoryDuration(story._id);
        }

        return successResponse(res, 200, "Story updated successfully", { story });
    } catch (error) {
        console.error("UPDATE STORY ERROR:", error);
        return errorResponse(res, 500, "Error updating story");
    }
};

/**
 * Delete story (Admin only)
 */
export const deleteStory = async (req, res) => {
    try {
        const { id } = req.params;

        const story = await Story.findByIdAndDelete(id);

        if (!story) {
            return errorResponse(res, 404, "Story not found");
        }

        return successResponse(res, 200, "Story deleted successfully");
    } catch (error) {
        console.error("DELETE STORY ERROR:", error);
        return errorResponse(res, 500, "Error deleting story");
    }
};

/**
 * Get stories by category
 */
export const getStoriesByCategory = async (req, res) => {
    try {
        const { category } = req.params;
        const { page = 1, limit = 10 } = req.query;

        const { stories, total } = await getPaginatedStories(
            { category },
            parseInt(page),
            parseInt(limit)
        );

        return paginatedResponse(
            res,
            200,
            `Stories in category '${category}' retrieved successfully`,
            stories,
            parseInt(page),
            parseInt(limit),
            total
        );
    } catch (error) {
        console.error("GET STORIES BY CATEGORY ERROR:", error);
        return errorResponse(res, 500, "Error retrieving stories");
    }
};

/**
 * Search stories
 */
export const searchStoriesController = async (req, res) => {
    try {
        const { q, page = 1, limit = 10 } = req.query;

        if (!q) {
            return errorResponse(res, 400, "Search query is required");
        }

        const { stories, total } = await searchStories(q, parseInt(page), parseInt(limit));

        return paginatedResponse(
            res,
            200,
            "Search results retrieved successfully",
            stories,
            parseInt(page),
            parseInt(limit),
            total
        );
    } catch (error) {
        console.error("SEARCH STORIES ERROR:", error);
        return errorResponse(res, 500, "Error searching stories");
    }
};

/**
 * Get recommended stories for a child
 */
export const getRecommendations = async (req, res) => {
    try {
        const { childId } = req.params;
        const { limit = 10 } = req.query;

        const ChildProfile = (await import("../models/ChildProfile.js")).default;
        const childProfile = await ChildProfile.findById(childId);

        if (!childProfile) {
            return errorResponse(res, 404, "Child profile not found");
        }

        const stories = await getRecommendedStories(childProfile, parseInt(limit));

        return successResponse(res, 200, "Recommendations retrieved successfully", { stories });
    } catch (error) {
        console.error("GET RECOMMENDATIONS ERROR:", error);
        return errorResponse(res, 500, "Error retrieving recommendations");
    }
};
/**
 * Get featured stories (public)
 */
export const getFeaturedStories = async (req, res) => {
    try {
        // Fetch top 5 stories by views and likes
        const stories = await Story.find({ isPublished: true })
            .sort({ views: -1, likes: -1 })
            .limit(5)
            .select('-content -pages');

        return successResponse(res, 200, "Featured stories retrieved successfully", stories);
    } catch (error) {
        console.error("GET FEATURED STORIES ERROR:", error);
        return errorResponse(res, 500, "Error retrieving featured stories");
    }
};
