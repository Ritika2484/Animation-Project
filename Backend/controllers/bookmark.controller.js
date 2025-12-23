import Bookmark from "../models/Bookmark.js";
import { successResponse, errorResponse } from "../utils/response.js";

/**
 * Add bookmark
 */
export const addBookmark = async (req, res) => {
    try {
        const { childId, storyId, note } = req.body;

        if (!childId || !storyId) {
            return errorResponse(res, 400, "Child ID and Story ID are required");
        }

        // Check if bookmark already exists
        const existingBookmark = await Bookmark.findOne({ childProfile: childId, story: storyId });
        if (existingBookmark) {
            return errorResponse(res, 400, "Bookmark already exists for this story");
        }

        const bookmark = await Bookmark.create({
            childProfile: childId,
            story: storyId,
            note: note || "",
        });

        await bookmark.populate('story', 'title coverImage category');

        return successResponse(res, 201, "Bookmark added successfully", { bookmark });
    } catch (error) {
        console.error("ADD BOOKMARK ERROR:", error);
        return errorResponse(res, 500, "Error adding bookmark");
    }
};

/**
 * Remove bookmark
 */
export const removeBookmark = async (req, res) => {
    try {
        const { bookmarkId } = req.params;

        const bookmark = await Bookmark.findByIdAndDelete(bookmarkId);

        if (!bookmark) {
            return errorResponse(res, 404, "Bookmark not found");
        }

        return successResponse(res, 200, "Bookmark removed successfully");
    } catch (error) {
        console.error("REMOVE BOOKMARK ERROR:", error);
        return errorResponse(res, 500, "Error removing bookmark");
    }
};

/**
 * Get bookmarks by child
 */
export const getBookmarksByChild = async (req, res) => {
    try {
        const { childId } = req.params;

        const bookmarks = await Bookmark.find({ childProfile: childId })
            .populate('story', 'title description coverImage category ageGroup')
            .sort({ createdAt: -1 });

        return successResponse(res, 200, "Bookmarks retrieved successfully", { bookmarks });
    } catch (error) {
        console.error("GET BOOKMARKS ERROR:", error);
        return errorResponse(res, 500, "Error retrieving bookmarks");
    }
};

/**
 * Check if story is bookmarked
 */
export const checkIfBookmarked = async (req, res) => {
    try {
        const { childId, storyId } = req.params;

        const bookmark = await Bookmark.findOne({
            childProfile: childId,
            story: storyId,
        });

        return successResponse(res, 200, "Bookmark status retrieved", {
            isBookmarked: !!bookmark,
            bookmarkId: bookmark?._id || null,
        });
    } catch (error) {
        console.error("CHECK BOOKMARK ERROR:", error);
        return errorResponse(res, 500, "Error checking bookmark status");
    }
};
