import { successResponse, errorResponse } from "../utils/response.js";
import { updateProgress, getChildProgress, getProgressStats, markStoryComplete } from "../services/progress.service.js";

/**
 * Update reading progress
 */
export const updateReadingProgress = async (req, res) => {
    try {
        const { childId, storyId, progress, lastReadPosition } = req.body;

        if (!childId || !storyId || progress === undefined) {
            return errorResponse(res, 400, "Child ID, Story ID, and progress are required");
        }

        if (progress < 0 || progress > 100) {
            return errorResponse(res, 400, "Progress must be between 0 and 100");
        }

        const progressData = await updateProgress(
            childId,
            storyId,
            progress,
            lastReadPosition || 0
        );

        return successResponse(res, 200, "Progress updated successfully", { progress: progressData });
    } catch (error) {
        console.error("UPDATE PROGRESS ERROR:", error);
        return errorResponse(res, 500, "Error updating progress");
    }
};

/**
 * Get progress for a child
 */
export const getProgressByChild = async (req, res) => {
    try {
        const { childId } = req.params;

        const progress = await getChildProgress(childId);

        return successResponse(res, 200, "Progress retrieved successfully", { progress });
    } catch (error) {
        console.error("GET PROGRESS ERROR:", error);
        return errorResponse(res, 500, "Error retrieving progress");
    }
};

/**
 * Get progress statistics for a child
 */
export const getChildStats = async (req, res) => {
    try {
        const { childId } = req.params;

        const stats = await getProgressStats(childId);

        return successResponse(res, 200, "Statistics retrieved successfully", { stats });
    } catch (error) {
        console.error("GET STATS ERROR:", error);
        return errorResponse(res, 500, "Error retrieving statistics");
    }
};

/**
 * Mark story as complete
 */
export const markComplete = async (req, res) => {
    try {
        const { childId, storyId } = req.body;

        if (!childId || !storyId) {
            return errorResponse(res, 400, "Child ID and Story ID are required");
        }

        const progress = await markStoryComplete(childId, storyId);

        return successResponse(res, 200, "Story marked as complete", { progress });
    } catch (error) {
        console.error("MARK COMPLETE ERROR:", error);
        return errorResponse(res, 500, "Error marking story as complete");
    }
};
