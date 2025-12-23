import mongoose from "mongoose";

const ChildProfileSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Child name is required"],
        trim: true
    },
    age: {
        type: Number,
        required: [true, "Child age is required"],
        min: [0, "Age cannot be negative"],
        max: [18, "Age cannot exceed 18"]
    },
    avatar: {
        type: String,
        default: null
    },
    parentUser: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    preferences: {
        favoriteCategories: [{
            type: String,
            enum: ["adventure", "fantasy", "educational", "fairy-tale", "science", "animals", "friendship", "mystery"]
        }],
        ageGroup: {
            type: String,
            enum: ["0-2", "3-5", "6-8", "9-12", "13+"]
        },
        readingLevel: {
            type: String,
            enum: ["beginner", "intermediate", "advanced"],
            default: "beginner"
        }
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

// Index for faster queries
ChildProfileSchema.index({ parentUser: 1 });

export default mongoose.model("ChildProfile", ChildProfileSchema);
