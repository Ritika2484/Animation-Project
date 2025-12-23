import { useState, useEffect, useContext } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Lottie from 'lottie-react';
import heroAnimation from '@assets/animations/hero-animation.json';
import { AuthContext } from '@context/AuthContext';
import { storyAPI, childAPI, progressAPI, adminAPI } from '@api';
import StoryCard from '@components/story/StoryCard';
import Button from '@components/common/Button';
import Toast from '@components/common/Toast';
import './Home.css';

// Public Home Page Component
const PublicHome = () => {
    const navigate = useNavigate();
    const [featuredStories, setFeaturedStories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showToast, setShowToast] = useState(false);

    useEffect(() => {
        const fetchFeatured = async () => {
            try {
                const response = await storyAPI.getFeaturedStories();
                setFeaturedStories(response.data?.stories || []);
            } catch (error) {
                console.error("Failed to fetch featured stories:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchFeatured();
    }, []);

    const handleExploreStories = () => {
        setShowToast(true);
        setTimeout(() => {
            navigate('/login');
        }, 1500);
    };

    return (
        <div className="home public-home">
            {showToast && (
                <Toast
                    message="Please login first to explore stories! 📚"
                    type="info"
                    onClose={() => setShowToast(false)}
                    duration={1500}
                />
            )}

            {/* Hero Section */}
            <section className="hero-main">
                <div className="hero-content container">
                    <motion.div
                        className="hero-text"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="hero-title">
                            Welcome to <span className="hero-text-gradient">MagicTales</span> 🦊🐻🦄
                        </h1>
                        <p className="hero-subtitle">
                            ✨ Magical storybooks with adorable animals, fun animations, and audio narration! 🎵
                        </p>
                        <div className="hero-buttons">
                            <Button size="lg" onClick={handleExploreStories}>
                                Explore Stories 📚
                            </Button>
                            <Button size="lg" variant="outline" onClick={() => navigate('/register')}>
                                Get Started
                            </Button>
                        </div>
                    </motion.div>

                    <motion.div
                        className="hero-animation"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <Lottie animationData={heroAnimation} loop={true} />
                    </motion.div>
                </div>
            </section>

            {/* Featured Stories */}
            <section className="featured-section">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        <h2 className="section-title">✨ Featured Stories</h2>
                        {loading ? (
                            <div className="loading-state">Loading stories...</div>
                        ) : (
                            <>
                                <div className="featured-grid">
                                    {featuredStories.slice(0, 6).map((story, index) => (
                                        <StoryCard key={story._id} story={story} index={index} />
                                    ))}
                                </div>
                                <div className="featured-cta">
                                    <Button onClick={handleExploreStories}>
                                        View All Stories →
                                    </Button>
                                </div>
                            </>
                        )}
                    </motion.div>
                </div>
            </section>

            {/* Features */}
            <section className="features-section">
                <div className="container">
                    <h2 className="section-title">Why Choose MagicTales Stories?</h2>
                    <div className="features-grid">
                        <motion.div className="feature-card" whileHover={{ y: -5 }}>
                            <div className="feature-icon">🎨</div>
                            <h3>Beautiful Illustrations</h3>
                            <p>Stunning visuals that captivate young minds</p>
                        </motion.div>

                        <motion.div className="feature-card" whileHover={{ y: -5 }}>
                            <div className="feature-icon">🎵</div>
                            <h3>Audio Narration</h3>
                            <p>Professional voice-overs for every story</p>
                        </motion.div>

                        <motion.div className="feature-card" whileHover={{ y: -5 }}>
                            <div className="feature-icon">✨</div>
                            <h3>Interactive Animations</h3>
                            <p>Engaging animations that bring stories to life</p>
                        </motion.div>

                        <motion.div className="feature-card" whileHover={{ y: -5 }}>
                            <div className="feature-icon">📊</div>
                            <h3>Track Progress</h3>
                            <p>Monitor your child's reading journey</p>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

// Logged-in User Dashboard Component
const UserDashboard = ({ user }) => {
    const navigate = useNavigate();
    const [children, setChildren] = useState([]);
    const [recentStories, setRecentStories] = useState([]);
    const [events, setEvents] = useState([]);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                // Fetch children profiles
                const childrenResponse = await childAPI.getChildren();
                setChildren(childrenResponse.data?.children || []);

                // Fetch recent/featured stories
                const storiesResponse = await storyAPI.getFeaturedStories();
                setRecentStories(storiesResponse.data?.stories || []);

                // Fetch events (if available)
                try {
                    const eventsResponse = await adminAPI.getEvents(true);
                    setEvents(eventsResponse.data?.events || []);
                } catch (err) {
                    // Events might not be available for non-admin users
                    console.log('Events not available');
                }

                // Fetch user stats
                try {
                    const statsResponse = await progressAPI.getChildProgressStats(
                        childrenResponse.data?.children?.[0]?._id
                    );
                    setStats(statsResponse.data);
                } catch (err) {
                    console.log('Stats not available');
                }
            } catch (error) {
                console.error('Failed to fetch dashboard data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    if (loading) {
        return (
            <div className="home user-dashboard">
                <div className="container">
                    <div className="loading-state">Loading your dashboard...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="home user-dashboard">
            {/* Hero Welcome Section with Animation */}
            <section className="dashboard-hero">
                <div className="container hero-content">
                    <motion.div
                        className="hero-text"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="welcome-title">
                            Welcome back, {user.firstName || user.username}! 👋
                        </h1>
                        <p className="welcome-subtitle">
                            Ready to continue your magical reading journey?
                        </p>
                        <div className="hero-buttons">
                            <Button size="lg" onClick={() => navigate('/library')}>
                                Browse Stories 📚
                            </Button>
                            <Button size="lg" variant="outline" onClick={() => navigate('/create-child')}>
                                Manage Children 👶
                            </Button>
                        </div>
                    </motion.div>

                    <motion.div
                        className="hero-animation"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <Lottie animationData={heroAnimation} loop={true} />
                    </motion.div>
                </div>
            </section>

            {/* Quick Actions */}
            <section className="quick-actions-section">
                <div className="container">
                    <div className="quick-actions-grid">
                        <motion.div
                            className="action-card"
                            whileHover={{ scale: 1.02 }}
                            onClick={() => navigate('/library')}
                        >
                            <div className="action-icon">📚</div>
                            <h3>Browse Stories</h3>
                            <p>Explore our magical collection</p>
                        </motion.div>

                        <motion.div
                            className="action-card"
                            whileHover={{ scale: 1.02 }}
                            onClick={() => navigate('/create-child')}
                        >
                            <div className="action-icon">👶</div>
                            <h3>Manage Children</h3>
                            <p>Create or edit child profiles</p>
                        </motion.div>

                        <motion.div
                            className="action-card"
                            whileHover={{ scale: 1.02 }}
                            onClick={() => navigate('/bookmarks')}
                        >
                            <div className="action-icon">⭐</div>
                            <h3>Bookmarks</h3>
                            <p>View saved favorite stories</p>
                        </motion.div>

                        <motion.div
                            className="action-card"
                            whileHover={{ scale: 1.02 }}
                            onClick={() => navigate('/profile')}
                        >
                            <div className="action-icon">👤</div>
                            <h3>My Profile</h3>
                            <p>View and edit your profile</p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Child Profiles */}
            <section className="children-section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">👶 Child Profiles</h2>
                        <Button size="sm" onClick={() => navigate('/create-child')}>
                            + Add Child
                        </Button>
                    </div>
                    {children.length === 0 ? (
                        <div className="empty-state">
                            <p>No child profiles yet. Create one to get started!</p>
                            <Button onClick={() => navigate('/create-child')}>
                                Create Child Profile
                            </Button>
                        </div>
                    ) : (
                        <div className="children-grid">
                            {children.map((child) => (
                                <motion.div
                                    key={child._id}
                                    className="child-card"
                                    whileHover={{ y: -5 }}
                                    onClick={() => navigate(`/child/${child._id}`)}
                                >
                                    <div className="child-avatar">{child.avatar || '👶'}</div>
                                    <h3>{child.name}</h3>
                                    <p className="child-age">{child.age} years old</p>
                                    <p className="child-level">
                                        {child.preferences?.readingLevel || 'Beginner'}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Continue Reading / Recent Stories */}
            <section className="stories-section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">📖 Featured Stories</h2>
                        <Button size="sm" onClick={() => navigate('/library')}>
                            View All
                        </Button>
                    </div>
                    <div className="stories-grid">
                        {recentStories.slice(0, 4).map((story, index) => (
                            <StoryCard key={story._id} story={story} index={index} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Events Section */}
            {events.length > 0 && (
                <section className="events-section">
                    <div className="container">
                        <h2 className="section-title">🎉 Upcoming Events</h2>
                        <div className="events-grid">
                            {events.slice(0, 3).map((event) => (
                                <motion.div
                                    key={event._id}
                                    className="event-card"
                                    whileHover={{ scale: 1.02 }}
                                >
                                    {event.imageUrl && (
                                        <img
                                            src={event.imageUrl}
                                            alt={event.title}
                                            className="event-image"
                                        />
                                    )}
                                    <div className="event-content">
                                        <h3>{event.title}</h3>
                                        <p>{event.description}</p>
                                        <span className="event-date">
                                            {new Date(event.eventDate).toLocaleDateString()}
                                        </span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Reading Stats */}
            {stats && (
                <section className="stats-section">
                    <div className="container">
                        <h2 className="section-title">📊 Reading Progress</h2>
                        <div className="stats-grid">
                            <div className="stat-card">
                                <div className="stat-value">{stats.totalStories || 0}</div>
                                <div className="stat-label">Stories Read</div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-value">{stats.completedStories || 0}</div>
                                <div className="stat-label">Completed</div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-value">{stats.totalReadingTime || 0}m</div>
                                <div className="stat-label">Reading Time</div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-value">{stats.averageProgress || 0}%</div>
                                <div className="stat-label">Avg Progress</div>
                            </div>
                        </div>
                    </div>
                </section>
            )}
        </div>
    );
};

// Main Home Component
const Home = () => {
    const { user, isAuthenticated, loading } = useContext(AuthContext);

    if (loading) {
        return (
            <div className="home">
                <div className="container">
                    <div className="loading-state">Loading...</div>
                </div>
            </div>
        );
    }

    // Show different views based on authentication status
    return isAuthenticated && user ? <UserDashboard user={user} /> : <PublicHome />;
};

export default Home;
