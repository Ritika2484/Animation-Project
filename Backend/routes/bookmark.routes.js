import express from "express";
import {
    addBookmark,
    removeBookmark,
    getBookmarksByChild,
    checkIfBookmarked
} from "../controllers/bookmark.controller.js";
import { isAuthenticated } from "../middleware/auth.middleware.js";

const router = express.Router();

// All routes require authentication
router.use(isAuthenticated);

router.post("/add", addBookmark);
router.delete("/remove/:bookmarkId", removeBookmark);
router.get("/child/:childId", getBookmarksByChild);
router.get("/check/:childId/:storyId", checkIfBookmarked);

export default router;
