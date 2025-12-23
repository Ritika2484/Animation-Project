import mongoose from "mongoose";

const BookmarkSchema = new mongoose.Schema({
    childProfile: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "ChildProfile",
        required: true
    },
    story: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Story",
        required: true
    },
    note: {
        type: String,
        maxlength: [500, "Note cannot exceed 500 characters"]
    }
}, { timestamps: true });

// Compound unique index to prevent duplicate bookmarks
BookmarkSchema.index({ childProfile: 1, story: 1 }, { unique: true });

// Index for querying bookmarks by child
BookmarkSchema.index({ childProfile: 1, createdAt: -1 });

export default mongoose.model("Bookmark", BookmarkSchema);
