import express from "express";
import {
    getAllUsers,
    getUserById,
    updateUserRole,
    deleteUser,
    createEvent,
    updateEvent,
    deleteEvent,
    getEvents,
    getDashboardStats
} from "../controllers/admin.controller.js";
import { isAuthenticated } from "../middleware/auth.middleware.js";
import { isAdmin } from "../middleware/admin.middleware.js";

const router = express.Router();

// All routes require authentication and admin role
router.use(isAuthenticated);
router.use(isAdmin);

// User management
router.get("/users", getAllUsers);
router.get("/users/:id", getUserById);
router.put("/users/:id/role", updateUserRole);
router.delete("/users/:id", deleteUser);

// Event management
router.post("/events", createEvent);
router.put("/events/:id", updateEvent);
router.delete("/events/:id", deleteEvent);
router.get("/events", getEvents);

// Dashboard
router.get("/dashboard/stats", getDashboardStats);

export default router;
