import express from "express";
import {
    getAllStories,
    getStoryById,
    createStory,
    updateStory,
    deleteStory,
    getStoriesByCategory,
    searchStoriesController,
    getRecommendations,
    getFeaturedStories
} from "../controllers/story.controller.js";
import { isAuthenticated, optionalAuth } from "../middleware/auth.middleware.js";
import { isAdmin } from "../middleware/admin.middleware.js";

const router = express.Router();

// Public routes (with optional auth for personalization)
router.get("/featured", getFeaturedStories);
router.get("/", optionalAuth, getAllStories);
router.get("/search", optionalAuth, searchStoriesController);
router.get("/category/:category", optionalAuth, getStoriesByCategory);
router.get("/recommendations/:childId", optionalAuth, getRecommendations);
router.get("/:id", optionalAuth, getStoryById);

// Admin-only routes
router.post("/", isAuthenticated, isAdmin, createStory);
router.put("/:id", isAuthenticated, isAdmin, updateStory);
router.delete("/:id", isAuthenticated, isAdmin, deleteStory);

export default router;
