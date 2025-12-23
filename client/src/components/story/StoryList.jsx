import StoryCard from './StoryCard';
import './StoryList.css';

const StoryList = ({ stories, loading = false }) => {
    if (loading) {
        return (
            <div className="story-list-loading">
                <p>Loading stories...</p>
            </div>
        );
    }

    if (!stories || stories.length === 0) {
        return (
            <div className="story-list-empty">
                <p>📚 No stories found</p>
                <p className="story-list-empty-subtitle">Try adjusting your filters</p>
            </div>
        );
    }

    return (
        <div className="story-list">
            {stories.map((story, index) => (
                <StoryCard key={story._id} story={story} index={index} />
            ))}
        </div>
    );
};

export default StoryList;
