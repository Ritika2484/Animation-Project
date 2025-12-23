import express from "express";
import { uploadFile, deleteImage } from "../controllers/upload.controller.js";
import { isAuthenticated } from "../middleware/auth.middleware.js";
import { upload } from "../services/upload.service.js";

const router = express.Router();

// All routes require authentication
router.use(isAuthenticated);

// Upload single image
router.post("/image", upload.single('image'), uploadFile);

// Upload single audio
router.post("/audio", upload.single('audio'), uploadFile);

// Delete image
router.delete("/image/:filename", deleteImage);

export default router;
