import { motion } from 'framer-motion';
import AnimationView from './AnimationView';
import VideoPlayer from './VideoPlayer';
import './PageView.css';

const PageView = ({ page }) => {
    if (!page) return null;

    return (
        <motion.div
            className="page-view"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
        >
            {/* Page Content - Video or Image */}
            <div className="page-view-image">
                {page.videoUrl ? (
                    <VideoPlayer videoUrl={page.videoUrl} />
                ) : (
                    <>
                        <img src={page.image} alt={`Page ${page.pageNumber}`} />

                        {/* Animation Overlay */}
                        {page.hasAnimation && (
                            <div className="page-view-animation">
                                <AnimationView />
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* Page Text */}
            <div className="page-view-text">
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    {page.text}
                </motion.p>
            </div>
        </motion.div>
    );
};

export default PageView;
