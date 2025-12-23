import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { getAgeGroupLabel } from '@utils/helpers';
import './StoryCard.css';

const StoryCard = ({ story, index = 0 }) => {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate(`/story/${story._id}`);
    };

    return (
        <motion.div
            className="story-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -8 }}
            onClick={handleClick}
        >
            <div className="story-card-image">
                <img src={story.coverImage} alt={story.title} />
                <div className="story-card-overlay">
                    <span className="story-card-duration">📖 {story.duration} min</span>
                </div>
            </div>

            <div className="story-card-content">
                <h3 className="story-card-title">{story.title}</h3>
                <p className="story-card-description">{story.description}</p>

                <div className="story-card-meta">
                    <span className="story-card-badge badge-age">
                        {getAgeGroupLabel(story.ageGroup)}
                    </span>
                    <span className="story-card-badge badge-genre">
                        {story.category}
                    </span>
                </div>

                <p className="story-card-author">by {story.author}</p>
            </div>
        </motion.div>
    );
};

export default StoryCard;
