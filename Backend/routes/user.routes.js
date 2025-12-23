import express from "express";
import { getUserProfile, updateProfile, changePassword, deleteAccount, getStats } from "../controllers/user.controller.js";
import { isAuthenticated } from "../middleware/auth.middleware.js";

const router = express.Router();

// All routes require authentication
router.use(isAuthenticated);

router.get("/profile", getUserProfile);
router.put("/profile", updateProfile);
router.put("/change-password", changePassword);
router.delete("/account", deleteAccount);
router.get("/stats", getStats);

export default router;
