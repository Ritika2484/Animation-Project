import mongoose from "mongoose";

const EventSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Event title is required"],
        trim: true,
        maxlength: [200, "Title cannot exceed 200 characters"]
    },
    description: {
        type: String,
        required: [true, "Event description is required"],
        maxlength: [2000, "Description cannot exceed 2000 characters"]
    },
    eventDate: {
        type: Date,
        required: [true, "Event date is required"]
    },
    imageUrl: {
        type: String,
        default: null
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    isActive: {
        type: Boolean,
        default: true
    },
    eventType: {
        type: String,
        enum: ["announcement", "contest", "new-story", "special-event"],
        default: "announcement"
    },
    priority: {
        type: String,
        enum: ["low", "medium", "high"],
        default: "medium"
    }
}, { timestamps: true });

// Index for active events
EventSchema.index({ isActive: 1, eventDate: -1 });

export default mongoose.model("Event", EventSchema);
