import mongoose from "mongoose";

const StoryProgressSchema = new mongoose.Schema({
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
    progress: {
        type: Number,
        default: 0,
        min: 0,
        max: 100 // Percentage
    },
    lastReadPosition: {
        type: Number, // Character position or page number
        default: 0
    },
    isCompleted: {
        type: Boolean,
        default: false
    },
    completedAt: {
        type: Date,
        default: null
    },
    lastAccessedAt: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

// Compound index to ensure one progress record per child per story
StoryProgressSchema.index({ childProfile: 1, story: 1 }, { unique: true });

// Index for querying by child
StoryProgressSchema.index({ childProfile: 1, lastAccessedAt: -1 });

// Method to mark as complete
StoryProgressSchema.methods.markComplete = function () {
    this.isCompleted = true;
    this.progress = 100;
    this.completedAt = new Date();
    return this.save();
};

export default mongoose.model("StoryProgress", StoryProgressSchema);
