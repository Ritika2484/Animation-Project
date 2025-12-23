import { useState } from 'react';
import { AGE_GROUPS, READING_LEVELS, GENRES } from '@utils/constants';
import Button from '@components/common/Button';
import './StoryFilters.css';

const StoryFilters = ({ onFilterChange, onSearch }) => {
    const [filters, setFilters] = useState({
        ageGroup: '',
        readingLevel: '',
        genre: '',
    });
    const [searchQuery, setSearchQuery] = useState('');

    const handleFilterChange = (key, value) => {
        const newFilters = { ...filters, [key]: value };
        setFilters(newFilters);
        onFilterChange(newFilters);
    };

    const handleSearch = (e) => {
        e.preventDefault();
        onSearch(searchQuery);
    };

    const clearFilters = () => {
        setFilters({
            ageGroup: '',
            readingLevel: '',
            genre: '',
        });
        setSearchQuery('');
        onFilterChange({});
        onSearch('');
    };

    return (
        <div className="story-filters">
            {/* Search Bar */}
            <form className="story-filters-search" onSubmit={handleSearch}>
                <input
                    type="text"
                    placeholder="🔍 Search stories..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="story-filters-search-input"
                />
                <Button type="submit" size="sm">Search</Button>
            </form>

            {/* Filter Buttons */}
            <div className="story-filters-groups">
                {/* Age Group */}
                <div className="story-filters-group">
                    <label className="story-filters-label">Age Group:</label>
                    <div className="story-filters-buttons">
                        <button
                            className={`filter-btn ${!filters.ageGroup ? 'active' : ''}`}
                            onClick={() => handleFilterChange('ageGroup', '')}
                        >
                            All
                        </button>
                        {AGE_GROUPS.map((age) => (
                            <button
                                key={age.value}
                                className={`filter-btn ${filters.ageGroup === age.value ? 'active' : ''}`}
                                onClick={() => handleFilterChange('ageGroup', age.value)}
                            >
                                {age.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Reading Level */}
                <div className="story-filters-group">
                    <label className="story-filters-label">Reading Level:</label>
                    <div className="story-filters-buttons">
                        <button
                            className={`filter-btn ${!filters.readingLevel ? 'active' : ''}`}
                            onClick={() => handleFilterChange('readingLevel', '')}
                        >
                            All
                        </button>
                        {READING_LEVELS.map((level) => (
                            <button
                                key={level.value}
                                className={`filter-btn ${filters.readingLevel === level.value ? 'active' : ''}`}
                                onClick={() => handleFilterChange('readingLevel', level.value)}
                            >
                                {level.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Genre */}
                <div className="story-filters-group">
                    <label className="story-filters-label">Genre:</label>
                    <div className="story-filters-buttons">
                        <button
                            className={`filter-btn ${!filters.genre ? 'active' : ''}`}
                            onClick={() => handleFilterChange('genre', '')}
                        >
                            All
                        </button>
                        {GENRES.map((genre) => (
                            <button
                                key={genre.value}
                                className={`filter-btn ${filters.genre === genre.value ? 'active' : ''}`}
                                onClick={() => handleFilterChange('genre', genre.value)}
                            >
                                {genre.icon} {genre.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Clear Filters */}
            {(filters.ageGroup || filters.readingLevel || filters.genre || searchQuery) && (
                <div className="story-filters-clear">
                    <Button variant="ghost" size="sm" onClick={clearFilters}>
                        Clear All Filters
                    </Button>
                </div>
            )}
        </div>
    );
};

export default StoryFilters;
