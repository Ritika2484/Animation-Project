import { createContext, useState, useRef, useEffect } from 'react';
import { Howl } from 'howler';

export const PlayerContext = createContext(null);

export const PlayerProvider = ({ children }) => {
    const [currentStory, setCurrentStory] = useState(null);
    const [currentPage, setCurrentPage] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [volume, setVolume] = useState(0.8);
    const [autoPlay, setAutoPlay] = useState(false);
    const [progress, setProgress] = useState(0);
    const [duration, setDuration] = useState(0);

    const soundRef = useRef(null);
    const progressIntervalRef = useRef(null);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (soundRef.current) {
                soundRef.current.unload();
            }
            if (progressIntervalRef.current) {
                clearInterval(progressIntervalRef.current);
            }
        };
    }, []);

    // Load story
    const loadStory = (story, pages) => {
        // Stop current audio if playing
        if (soundRef.current) {
            soundRef.current.stop();
            soundRef.current.unload();
        }

        setCurrentStory({ ...story, pages });
        setCurrentPage(0);
        setIsPlaying(false);
        setProgress(0);
    };

    // Load audio for current page
    const loadAudio = (audioUrl) => {
        if (soundRef.current) {
            soundRef.current.unload();
        }

        if (!audioUrl) return;

        const sound = new Howl({
            src: [audioUrl],
            html5: true,
            volume: volume,
            onload: () => {
                setDuration(sound.duration());
            },
            onplay: () => {
                setIsPlaying(true);
                startProgressTracking();
            },
            onpause: () => {
                setIsPlaying(false);
                stopProgressTracking();
            },
            onstop: () => {
                setIsPlaying(false);
                setProgress(0);
                stopProgressTracking();
            },
            onend: () => {
                setIsPlaying(false);
                setProgress(0);
                stopProgressTracking();

                // Auto-advance to next page if enabled
                if (autoPlay && currentStory?.pages) {
                    if (currentPage < currentStory.pages.length - 1) {
                        setTimeout(() => nextPage(), 500);
                    }
                }
            },
        });

        soundRef.current = sound;
    };

    // Progress tracking
    const startProgressTracking = () => {
        progressIntervalRef.current = setInterval(() => {
            if (soundRef.current && soundRef.current.playing()) {
                setProgress(soundRef.current.seek());
            }
        }, 100);
    };

    const stopProgressTracking = () => {
        if (progressIntervalRef.current) {
            clearInterval(progressIntervalRef.current);
        }
    };

    // Playback controls
    const play = () => {
        if (soundRef.current) {
            soundRef.current.play();
        }
    };

    const pause = () => {
        if (soundRef.current) {
            soundRef.current.pause();
        }
    };

    const togglePlay = () => {
        if (isPlaying) {
            pause();
        } else {
            play();
        }
    };

    const seek = (time) => {
        if (soundRef.current) {
            soundRef.current.seek(time);
            setProgress(time);
        }
    };

    const changeVolume = (newVolume) => {
        setVolume(newVolume);
        if (soundRef.current) {
            soundRef.current.volume(newVolume);
        }
    };

    // Page navigation
    const nextPage = () => {
        if (currentStory?.pages && currentPage < currentStory.pages.length - 1) {
            if (soundRef.current) {
                soundRef.current.stop();
            }
            setCurrentPage((prev) => prev + 1);
        }
    };

    const previousPage = () => {
        if (currentPage > 0) {
            if (soundRef.current) {
                soundRef.current.stop();
            }
            setCurrentPage((prev) => prev - 1);
        }
    };

    const goToPage = (pageIndex) => {
        if (currentStory?.pages && pageIndex >= 0 && pageIndex < currentStory.pages.length) {
            if (soundRef.current) {
                soundRef.current.stop();
            }
            setCurrentPage(pageIndex);
        }
    };

    // Toggle auto-play
    const toggleAutoPlay = () => {
        setAutoPlay((prev) => !prev);
    };

    const value = {
        currentStory,
        currentPage,
        isPlaying,
        volume,
        autoPlay,
        progress,
        duration,
        loadStory,
        loadAudio,
        play,
        pause,
        togglePlay,
        seek,
        changeVolume,
        nextPage,
        previousPage,
        goToPage,
        toggleAutoPlay,
    };

    return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
};
