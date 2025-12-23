import { usePlayer } from '@hooks/usePlayer';
import { formatDuration } from '@utils/helpers';
import './AudioControls.css';

const AudioControls = () => {
    const {
        isPlaying,
        volume,
        progress,
        duration,
        togglePlay,
        seek,
        changeVolume,
        autoPlay,
        toggleAutoPlay,
    } = usePlayer();

    const handleProgressChange = (e) => {
        const newTime = parseFloat(e.target.value);
        seek(newTime);
    };

    const handleVolumeChange = (e) => {
        const newVolume = parseFloat(e.target.value);
        changeVolume(newVolume);
    };

    const progressPercent = duration > 0 ? (progress / duration) * 100 : 0;

    return (
        <div className="audio-controls">
            {/* Play/Pause Button */}
            <button className="audio-controls-play" onClick={togglePlay}>
                {isPlaying ? '⏸️' : '▶️'}
            </button>

            {/* Progress Bar */}
            <div className="audio-controls-progress">
                <span className="audio-controls-time">{formatDuration(progress)}</span>
                <input
                    type="range"
                    min="0"
                    max={duration || 100}
                    value={progress}
                    onChange={handleProgressChange}
                    className="audio-controls-slider"
                    style={{
                        background: `linear-gradient(to right, var(--color-primary) 0%, var(--color-primary) ${progressPercent}%, var(--color-border) ${progressPercent}%, var(--color-border) 100%)`
                    }}
                />
                <span className="audio-controls-time">{formatDuration(duration)}</span>
            </div>

            {/* Volume Control */}
            <div className="audio-controls-volume">
                <span className="audio-controls-icon">🔊</span>
                <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={volume}
                    onChange={handleVolumeChange}
                    className="audio-controls-slider audio-controls-slider-small"
                />
            </div>

            {/* Auto-play Toggle */}
            <button
                className={`audio-controls-autoplay ${autoPlay ? 'active' : ''}`}
                onClick={toggleAutoPlay}
                title="Auto-play next page"
            >
                🔄
            </button>
        </div>
    );
};

export default AudioControls;
