import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import StoryCard from '@components/story/StoryCard';
import Button from '@components/common/Button';
import './Bookmarks.css';

const Bookmarks = () => {
    const navigate = useNavigate();
    // In real app, fetch from API
    const bookmarkedStories = [];

    return (
        <div className="bookmarks-page">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="bookmarks-header">
                        <h1>My Bookmarks ⭐</h1>
                        <p>Your saved stories</p>
                    </div>

                    {bookmarkedStories.length === 0 ? (
                        <div className="bookmarks-empty">
                            <div className="bookmarks-empty-icon">📚</div>
                            <h2>No bookmarks yet</h2>
                            <p>Start adding your favorite stories to find them here</p>
                            <Button onClick={() => navigate('/library')}>
                                Browse Stories
                            </Button>
                        </div>
                    ) : (
                        <div className="bookmarks-grid">
                            {bookmarkedStories.map((story, index) => (
                                <StoryCard key={story._id} story={story} index={index} />
                            ))}
                        </div>
                    )}
                </motion.div>
            </div>
        </div>
    );
};

export default Bookmarks;
