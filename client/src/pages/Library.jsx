import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import StoryFilters from '@components/story/StoryFilters';
import StoryList from '@components/story/StoryList';
import { getStories } from '@api/story.api';
import './Library.css';

const Library = () => {
    const [filters, setFilters] = useState({});
    const [searchQuery, setSearchQuery] = useState('');
    const [stories, setStories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStories(filters, searchQuery);
    }, []);

    const fetchStories = async (currentFilters, query) => {
        setLoading(true);
        try {
            const apiFilters = {
                ...currentFilters,
                search: query
            };
            const response = await getStories(apiFilters);
            setStories(response.data); // backend returns stories in data field
        } catch (error) {
            console.error("Failed to fetch stories:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (newFilters) => {
        setFilters(newFilters);
        fetchStories(newFilters, searchQuery);
    };

    const handleSearch = (query) => {
        setSearchQuery(query);
        fetchStories(filters, query);
    };

    return (
        <div className="library-page">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="library-header">
                        <h1>Story Library</h1>
                        <p>Discover amazing stories for every age and interest</p>
                    </div>

                    <StoryFilters
                        onFilterChange={handleFilterChange}
                        onSearch={handleSearch}
                    />

                    <div className="library-results">
                        {loading ? (
                            <p>Loading stories...</p>
                        ) : (
                            <>
                                <p className="library-count">
                                    {stories.length} {stories.length === 1 ? 'story' : 'stories'} found
                                </p>
                                <StoryList stories={stories} />
                            </>
                        )}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Library;
