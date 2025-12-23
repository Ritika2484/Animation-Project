import Lottie from 'lottie-react';
import readingAnimation from '@assets/animations/reading-animation.json';
import './AnimationView.css';

const AnimationView = ({ animationData, size = 'md' }) => {
    const animation = animationData || readingAnimation;

    return (
        <div className={`animation-view animation-view-${size}`}>
            <Lottie
                animationData={animation}
                loop={true}
                autoplay={true}
            />
        </div>
    );
};

export default AnimationView;
