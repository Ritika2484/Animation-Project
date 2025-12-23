import { motion } from 'framer-motion';
import './ChildCard.css';

const ChildCard = ({ child, isActive, onClick }) => {
    return (
        <motion.div
            className={`child-card ${isActive ? 'child-card-active' : ''}`}
            onClick={() => onClick(child)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
        >
            <div className="child-card-avatar">{child.avatar || '👤'}</div>
            <div className="child-card-info">
                <h4 className="child-card-name">{child.name}</h4>
                <p className="child-card-age">{child.age} years old</p>
            </div>
            {isActive && <div className="child-card-badge">Active</div>}
        </motion.div>
    );
};

export default ChildCard;
