import Story from '../models/Story.js';
import { calculateReadingTime } from '../utils/helpers.js';

/**
 * Get paginated stories with filters
 * @param {Object} filters - Query filters
 * @param {Number} page - Page number
 * @param {Number} limit - Items per page
 * @returns {Object} Stories and pagination data
 */
export const getPaginatedStories = async (filters = {}, page = 1, limit = 10) => {
    const skip = (page - 1) * limit;

    const query = { isPublished: true, ...filters };

    const stories = await Story.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .select('-content -pages'); // Exclude full content and pages in list view

    const total = await Story.countDocuments(query);

    return {
        stories,
        total,
        page,
        limit,
    };
};

/**
 * Search stories by text
 * @param {String} searchTerm - Search query
 * @param {Number} page - Page number
 * @param {Number} limit - Items per page
 * @returns {Object} Stories and pagination data
 */
export const searchStories = async (searchTerm, page = 1, limit = 10) => {
    const skip = (page - 1) * limit;

    const stories = await Story.find({
        $text: { $search: searchTerm },
        isPublished: true,
    })
        .sort({ score: { $meta: 'textScore' } })
        .skip(skip)
        .limit(limit)
        .select('-content -pages');

    const total = await Story.countDocuments({
        $text: { $search: searchTerm },
        isPublished: true,
    });

    return {
        stories,
        total,
        page,
        limit,
    };
};

/**
 * Get recommended stories for a child based on preferences
 * @param {Object} childProfile - Child profile object
 * @param {Number} limit - Number of recommendations
 * @returns {Array} Recommended stories
 */
export const getRecommendedStories = async (childProfile, limit = 10) => {
    const { preferences } = childProfile;

    const query = {
        isPublished: true,
        ageGroup: preferences.ageGroup || childProfile.age,
    };

    // Add favorite categories if available
    if (preferences.favoriteCategories && preferences.favoriteCategories.length > 0) {
        query.category = { $in: preferences.favoriteCategories };
    }

    const stories = await Story.find(query)
        .sort({ views: -1, likes: -1 })
        .limit(limit)
        .select('-content -pages');

    return stories;
};

/**
 * Calculate and update story duration
 * @param {String} storyId - Story ID
 * @returns {Number} Duration in minutes
 */
export const updateStoryDuration = async (storyId) => {
    const story = await Story.findById(storyId);
    if (!story) return null;

    let fullText = story.content || '';
    if (story.pages && story.pages.length > 0) {
        fullText = story.pages.map(p => p.text).join(' ');
    }

    const duration = calculateReadingTime(fullText);
    story.duration = duration;
    await story.save();

    return duration;
};
