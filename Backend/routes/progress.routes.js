import express from "express";
import {
    updateReadingProgress,
    getProgressByChild,
    getChildStats,
    markComplete
} from "../controllers/progress.controller.js";
import { isAuthenticated } from "../middleware/auth.middleware.js";

const router = express.Router();

// All routes require authentication
router.use(isAuthenticated);

router.post("/update", updateReadingProgress);
router.post("/complete", markComplete);
router.get("/child/:childId", getProgressByChild);
router.get("/child/:childId/stats", getChildStats);

export default router;
