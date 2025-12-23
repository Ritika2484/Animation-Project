import { successResponse, errorResponse } from "../utils/response.js";
import { upload, deleteFile, getFileUrl } from "../services/upload.service.js";

/**
 * Upload file (image or audio)
 */
export const uploadFile = async (req, res) => {
    try {
        if (!req.file) {
            return errorResponse(res, 400, "No file uploaded");
        }

        const fileUrl = getFileUrl(req.file.filename);

        return successResponse(res, 201, "File uploaded successfully", {
            filename: req.file.filename,
            url: fileUrl,
            size: req.file.size,
            mimetype: req.file.mimetype
        });
    } catch (error) {
        console.error("UPLOAD FILE ERROR:", error);
        return errorResponse(res, 500, "Error uploading file");
    }
};

/**
 * Delete image
 */
export const deleteImage = async (req, res) => {
    try {
        const { filename } = req.params;

        const deleted = deleteFile(filename);

        if (!deleted) {
            return errorResponse(res, 404, "File not found");
        }

        return successResponse(res, 200, "Image deleted successfully");
    } catch (error) {
        console.error("DELETE IMAGE ERROR:", error);
        return errorResponse(res, 500, "Error deleting image");
    }
};
