import mongoose from "mongoose";

const StorySchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Story title is required"],
        trim: true,
        maxlength: [200, "Title cannot exceed 200 characters"]
    },
    description: {
        type: String,
        required: [true, "Story description is required"],
        maxlength: [1000, "Description cannot exceed 1000 characters"]
    },
    pages: [{
        text: {
            type: String,
            required: [true, "Page text is required"]
        },
        image: {
            type: String,
            required: [true, "Page image is required"]
        },
        audio: {
            type: String
        }
    }],
    content: {
        type: String, // Keep for backward compatibility or summary
        default: ""
    },
    coverImage: {
        type: String,
        default: null
    },
    ageGroup: {
        type: String,
        required: true,
        enum: ["0-3", "4-6", "7-9", "10-12", "13+"]
    },
    readingLevel: {
        type: String,
        required: true,
        enum: ["beginner", "intermediate", "advanced"]
    },
    category: {
        type: String,
        required: true,
        enum: ["adventure", "fantasy", "educational", "fairy-tale", "science", "animals", "friendship", "mystery", "bedtime"]
    },
    tags: [{
        type: String,
        trim: true
    }],
    author: {
        type: String,
        default: "Anonymous"
    },
    duration: {
        type: Number, // Reading time in minutes
        default: 5
    },
    isPublished: {
        type: Boolean,
        default: false
    },
    views: {
        type: Number,
        default: 0
    },
    likes: {
        type: Number,
        default: 0
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }
}, { timestamps: true });

// Indexes for better query performance
StorySchema.index({ category: 1, ageGroup: 1 });
StorySchema.index({ isPublished: 1 });
StorySchema.index({ title: 'text', description: 'text', tags: 'text' }); // Text search

// Method to increment views
StorySchema.methods.incrementViews = function () {
    this.views += 1;
    return this.save();
};

export default mongoose.model("Story", StorySchema);
