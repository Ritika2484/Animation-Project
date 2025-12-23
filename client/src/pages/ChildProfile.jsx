import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { childAPI, bookmarkAPI, progressAPI } from '@api';
import StoryCard from '@components/story/StoryCard';
import Button from '@components/common/Button';
import './ChildProfile.css';

const ChildProfile = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [child, setChild] = useState(null);
    const [bookmarkedStories, setBookmarkedStories] = useState([]);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchChildData = async () => {
            try {
                // Fetch child details
                const childResponse = await childAPI.getChildById(id);
                setChild(childResponse.data?.child);

                // Fetch bookmarked stories for this child
                const bookmarksResponse = await bookmarkAPI.getBookmarks(id);
                setBookmarkedStories(bookmarksResponse.data?.bookmarks || []);

                // Fetch reading stats
                try {
                    const statsResponse = await progressAPI.getChildProgressStats(id);
                    setStats(statsResponse.data);
                } catch (err) {
                    console.log('Stats not available');
                }
            } catch (error) {
                console.error('Failed to fetch child data:', error);
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchChildData();
        }
    }, [id]);

    if (loading) {
        return (
            <div className="child-profile-page">
                <div className="container">
                    <div className="loading-state">Loading child profile...</div>
                </div>
            </div>
        );
    }

    if (!child) {
        return (
            <div className="child-profile-page">
                <div className="container">
                    <div className="error-state">
                        <h2>Child profile not found</h2>
                        <Button onClick={() => navigate('/')}>Go Home</Button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="child-profile-page">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    {/* Back Button */}
                    <button className="back-button" onClick={() => navigate('/')}>
                        ← Back to Home
                    </button>

                    {/* Child Header */}
                    <div className="child-profile-header">
                        <div className="child-avatar-large">
                            {child.avatar || '👶'}
                        </div>
                        <div className="child-info">
                            <h1>{child.name}</h1>
                            <p className="child-age">Age: {child.age} years old</p>
                            <p className="child-age-group">
                                Reading Level: {child.preferences?.ageGroup || 'Not set'}
                            </p>
                        </div>
                    </div>

                    {/* Reading Stats */}
                    {stats && (
                        <div className="stats-section">
                            <h2>📊 Reading Statistics</h2>
                            <div className="stats-grid">
                                <div className="stat-card">
                                    <div className="stat-icon">📚</div>
                                    <div className="stat-value">{stats.totalStoriesRead || 0}</div>
                                    <div className="stat-label">Stories Read</div>
                                </div>
                                <div className="stat-card">
                                    <div className="stat-icon">⭐</div>
                                    <div className="stat-value">{bookmarkedStories.length}</div>
                                    <div className="stat-label">Bookmarks</div>
                                </div>
                                <div className="stat-card">
                                    <div className="stat-icon">🎯</div>
                                    <div className="stat-value">{stats.completedStories || 0}</div>
                                    <div className="stat-label">Completed</div>
                                </div>
                                <div className="stat-card">
                                    <div className="stat-icon">📖</div>
                                    <div className="stat-value">{stats.inProgressStories || 0}</div>
                                    <div className="stat-label">In Progress</div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Bookmarked Stories */}
                    <div className="bookmarks-section">
                        <div className="section-header">
                            <h2>⭐ Bookmarked Stories</h2>
                            <Button
                                size="sm"
                                variant="outline"
                                onClick={() => navigate('/library')}
                            >
                                Browse More Stories
                            </Button>
                        </div>

                        {bookmarkedStories.length === 0 ? (
                            <div className="empty-state">
                                <p>No bookmarked stories yet!</p>
                                <p className="empty-subtitle">
                                    Browse the library and bookmark your favorite stories
                                </p>
                                <Button onClick={() => navigate('/library')}>
                                    Explore Stories
                                </Button>
                            </div>
                        ) : (
                            <div className="stories-grid">
                                {bookmarkedStories.map((bookmark) => (
                                    <StoryCard
                                        key={bookmark._id}
                                        story={bookmark.story}
                                        showBookmark={true}
                                    />
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Actions */}
                    <div className="profile-actions">
                        <Button
                            variant="outline"
                            onClick={() => navigate(`/create-child?edit=${id}`)}
                        >
                            ✏️ Edit Profile
                        </Button>
                        <Button onClick={() => navigate('/library')}>
                            📚 Browse Stories
                        </Button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default ChildProfile;
