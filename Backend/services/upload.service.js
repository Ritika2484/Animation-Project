import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { generateUniqueFilename } from '../utils/helpers.js';

// Ensure uploads directory exists
const uploadDir = process.env.UPLOAD_PATH || './uploads';
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Configure storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueName = generateUniqueFilename(file.originalname);
        cb(null, uniqueName);
    },
});

// File filter - only images
const fileFilter = (req, file, cb) => {
    const allowedImageTypes = /jpeg|jpg|png|gif|webp/;
    const allowedAudioTypes = /mp3|wav|ogg|m4a|mpeg/;

    const ext = path.extname(file.originalname).toLowerCase();
    const isImage = allowedImageTypes.test(ext) || allowedImageTypes.test(file.mimetype);
    const isAudio = allowedAudioTypes.test(ext) || allowedAudioTypes.test(file.mimetype);

    if (isImage || isAudio) {
        cb(null, true);
    } else {
        cb(new Error('Only image and audio files are allowed'));
    }
};

// Multer upload configuration
export const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: parseInt(process.env.MAX_FILE_SIZE) || 5 * 1024 * 1024, // 5MB default
    },
});

/**
 * Delete file from uploads directory
 * @param {String} filename - Name of file to delete
 * @returns {Boolean} Success status
 */
export const deleteFile = (filename) => {
    try {
        const filePath = path.join(uploadDir, filename);
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
            return true;
        }
        return false;
    } catch (error) {
        console.error('Error deleting file:', error);
        return false;
    }
};

/**
 * Get file URL
 * @param {String} filename - Name of file
 * @returns {String} File URL
 */
export const getFileUrl = (filename) => {
    if (!filename) return null;
    return `/uploads/${filename}`;
};
