import { useState, useRef, useEffect } from 'react';
import './VideoPlayer.css';

const VideoPlayer = ({ videoUrl, autoplay = true, loop = true, muted = true }) => {
    const iframeRef = useRef(null);
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);

    useEffect(() => {
        setIsLoading(true);
        setHasError(false);
    }, [videoUrl]);

    const handleLoad = () => {
        setIsLoading(false);
    };

    const handleError = () => {
        setIsLoading(false);
        setHasError(true);
    };

    if (!videoUrl) return null;

    return (
        <div className="video-player">
            {isLoading && (
                <div className="video-player-loading">
                    <div className="video-loader">
                        <div className="loader-spinner"></div>
                        <p>Loading animation...</p>
                    </div>
                </div>
            )}

            {hasError && (
                <div className="video-player-error">
                    <p>⚠️ Animation unavailable</p>
                </div>
            )}

            <iframe
                ref={iframeRef}
                src={videoUrl}
                className="video-player-iframe"
                title="Story Animation"
                onLoad={handleLoad}
                onError={handleError}
                style={{ display: isLoading || hasError ? 'none' : 'block' }}
            />
        </div>
    );
};

export default VideoPlayer;
