import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePlayer } from '@hooks/usePlayer';
import PageView from './PageView';
import AudioControls from './AudioControls';
import Button from '@components/common/Button';
import './StoryPlayer.css';

const StoryPlayer = () => {
    const {
        currentStory,
        currentPage,
        nextPage,
        previousPage,
        loadAudio,
    } = usePlayer();

    const pages = currentStory?.pages || [];
    const page = pages[currentPage];
    const isFirstPage = currentPage === 0;
    const isLastPage = currentPage === pages.length - 1;

    // Load audio when page changes
    useEffect(() => {
        if (page?.audioUrl) {
            loadAudio(page.audioUrl);
        }
    }, [currentPage, page?.audioUrl, loadAudio]);

    if (!currentStory) {
        return (
            <div className="story-player-empty">
                <p>No story loaded</p>
            </div>
        );
    }

    return (
        <div className="story-player">
            {/* Page Content */}
            <div className="story-player-content">
                <AnimatePresence mode="wait">
                    <PageView key={currentPage} page={page} />
                </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="story-player-controls">
                {/* Audio Controls */}
                {page?.audioUrl && (
                    <div className="story-player-audio">
                        <AudioControls />
                    </div>
                )}

                {/* Navigation */}
                <div className="story-player-nav">
                    <Button
                        variant="outline"
                        onClick={previousPage}
                        disabled={isFirstPage}
                    >
                        ← Previous
                    </Button>

                    <span className="story-player-page-indicator">
                        Page {currentPage + 1} of {pages.length}
                    </span>

                    <Button
                        variant="outline"
                        onClick={nextPage}
                        disabled={isLastPage}
                    >
                        Next →
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default StoryPlayer;
