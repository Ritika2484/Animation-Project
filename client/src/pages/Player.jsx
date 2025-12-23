import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { usePlayer } from '@hooks/usePlayer';
import { getStoryById } from '@data/dummyStories';
import StoryPlayer from '@components/player/StoryPlayer';
import './Player.css';

const Player = () => {
    const { id } = useParams();
    const { currentStory, loadStory } = usePlayer();

    useEffect(() => {
        if (!currentStory || currentStory._id !== id) {
            const story = getStoryById(id);
            if (story) {
                loadStory(story, story.pages);
            }
        }
    }, [id, currentStory, loadStory]);

    return (
        <div className="player-page">
            <StoryPlayer />
        </div>
    );
};

export default Player;
