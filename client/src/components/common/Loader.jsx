import { motion } from 'framer-motion';
import './Loader.css';

const Loader = ({ size = 'md', text, fullScreen = false }) => {
    const sizeClass = `loader-${size}`;

    if (fullScreen) {
        return (
            <div className="loader-fullscreen">
                <div className="loader-content">
                    <div className={`loader ${sizeClass}`}>
                        <motion.div
                            className="loader-circle"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        />
                    </div>
                    {text && <p className="loader-text">{text}</p>}
                </div>
            </div>
        );
    }

    return (
        <div className="loader-inline">
            <div className={`loader ${sizeClass}`}>
                <motion.div
                    className="loader-circle"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                />
            </div>
            {text && <p className="loader-text">{text}</p>}
        </div>
    );
};

export default Loader;
