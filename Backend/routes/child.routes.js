import express from "express";
import {
    createChildProfile,
    getChildProfiles,
    getChildProfileById,
    updateChildProfile,
    deleteChildProfile
} from "../controllers/child.controller.js";
import { isAuthenticated } from "../middleware/auth.middleware.js";

const router = express.Router();

// All routes require authentication
router.use(isAuthenticated);

router.post("/", createChildProfile);
router.get("/", getChildProfiles);
router.get("/:id", getChildProfileById);
router.put("/:id", updateChildProfile);
router.delete("/:id", deleteChildProfile);

export default router;
