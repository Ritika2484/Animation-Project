import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getStoryById } from '@api/story.api';
import { usePlayer } from '@hooks/usePlayer';
import Button from '@components/common/Button';
import { getAgeGroupLabel } from '@utils/helpers';
import './StoryPage.css';

const StoryPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { loadStory } = usePlayer();
    const [story, setStory] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchStory = async () => {
            try {
                const response = await getStoryById(id);
                setStory(response.data.story);
            } catch (err) {
                console.error("Failed to fetch story:", err);
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchStory();
        }
    }, [id]);

    if (loading) {
        return (
            <div className="story-page-loading">
                <div className="container">
                    <h1>Loading Story...</h1>
                </div>
            </div>
        );
    }

    if (error || !story) {
        return (
            <div className="story-page-error">
                <div className="container">
                    <h1>Story Not Found</h1>
                    <Button onClick={() => navigate('/library')}>
                        Back to Library
                    </Button>
                </div>
            </div>
        );
    }

    const handleStartReading = () => {
        loadStory(story, story.pages);
        navigate(`/player/${story._id}`);
    };

    return (
        <div className="story-page">
            <div className="container">
                <motion.div
                    className="story-detail"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="story-detail-image">
                        <img src={story.coverImage} alt={story.title} />
                    </div>

                    <div className="story-detail-content">
                        <div className="story-detail-badges">
                            <span className="badge badge-primary">{getAgeGroupLabel(story.ageGroup)}</span>
                            <span className="badge badge-secondary">{story.readingLevel}</span>
                            <span className="badge badge-secondary">{story.category}</span>
                        </div>

                        <h1 className="story-detail-title">{story.title}</h1>
                        <p className="story-detail-author">by {story.author}</p>
                        <p className="story-detail-description">{story.description}</p>

                        <div className="story-detail-meta">
                            <div className="meta-item">
                                <span className="meta-icon">📖</span>
                                <span>{story.pages.length} pages</span>
                            </div>
                            <div className="meta-item">
                                <span className="meta-icon">⏱️</span>
                                <span>{story.duration} minutes</span>
                            </div>
                        </div>

                        <div className="story-detail-actions">
                            <Button size="lg" onClick={handleStartReading}>
                                Start Reading 📚
                            </Button>
                            <Button size="lg" variant="outline">
                                Add to Bookmarks ⭐
                            </Button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default StoryPage;
