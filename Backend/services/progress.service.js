import StoryProgress from '../models/StoryProgress.js';

/**
 * Update or create progress for a story
 * @param {String} childId - Child profile ID
 * @param {String} storyId - Story ID
 * @param {Number} progress - Progress percentage
 * @param {Number} lastReadPosition - Last read position
 * @returns {Object} Updated progress
 */
export const updateProgress = async (childId, storyId, progress, lastReadPosition = 0) => {
    const progressData = await StoryProgress.findOneAndUpdate(
        { childProfile: childId, story: storyId },
        {
            $set: {
                progress,
                lastReadPosition,
                lastAccessedAt: new Date(),
                ...(progress >= 100 && {
                    isCompleted: true,
                    completedAt: new Date(),
                }),
            },
        },
        { new: true, upsert: true, runValidators: true }
    ).populate('story', 'title coverImage');

    return progressData;
};

/**
 * Get all progress for a child
 * @param {String} childId - Child profile ID
 * @returns {Array} Progress records
 */
export const getChildProgress = async (childId) => {
    const progress = await StoryProgress.find({ childProfile: childId })
        .populate('story', 'title coverImage category ageGroup')
        .sort({ lastAccessedAt: -1 });

    return progress;
};

/**
 * Get progress statistics for a child
 * @param {String} childId - Child profile ID
 * @returns {Object} Statistics
 */
export const getProgressStats = async (childId) => {
    const totalStarted = await StoryProgress.countDocuments({ childProfile: childId });
    const totalCompleted = await StoryProgress.countDocuments({
        childProfile: childId,
        isCompleted: true,
    });

    const inProgress = await StoryProgress.countDocuments({
        childProfile: childId,
        isCompleted: false,
        progress: { $gt: 0 },
    });

    // Calculate average progress
    const progressRecords = await StoryProgress.find({ childProfile: childId });
    const avgProgress = progressRecords.length > 0
        ? progressRecords.reduce((sum, p) => sum + p.progress, 0) / progressRecords.length
        : 0;

    return {
        totalStarted,
        totalCompleted,
        inProgress,
        averageProgress: Math.round(avgProgress),
    };
};

/**
 * Mark story as complete
 * @param {String} childId - Child profile ID
 * @param {String} storyId - Story ID
 * @returns {Object} Updated progress
 */
export const markStoryComplete = async (childId, storyId) => {
    const progress = await StoryProgress.findOne({
        childProfile: childId,
        story: storyId,
    });

    if (progress) {
        return await progress.markComplete();
    }

    // Create new completed progress if doesn't exist
    return await StoryProgress.create({
        childProfile: childId,
        story: storyId,
        progress: 100,
        isCompleted: true,
        completedAt: new Date(),
    });
};
