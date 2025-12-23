// Dummy story data for development
export const dummyStories = [
    {
        _id: '1',
        title: 'The Magical Forest Adventure',
        description: 'Join Luna the fox on an exciting journey through an enchanted forest filled with wonder and friendship.',
        coverImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400',
        ageGroup: '4-6',
        readingLevel: 'beginner',
        genre: 'adventure',
        author: 'Sarah Johnson',
        duration: 8,
        isFeatured: true,
        pages: [
            {
                pageNumber: 1,
                text: 'Once upon a time, in a magical forest, there lived a curious little fox named Luna.',
                image: 'https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=800',
                audioUrl: null,
                hasAnimation: false,
            },
            {
                pageNumber: 2,
                text: 'Luna loved to explore and make new friends. One sunny morning, she decided to venture deeper into the forest than ever before.',
                image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800',
                audioUrl: null,
                hasAnimation: false,
                videoUrl: '/videos/forest-animation.html',
            },
            {
                pageNumber: 3,
                text: 'She met a wise old owl who told her about a hidden treasure at the heart of the forest.',
                image: 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?w=800',
                audioUrl: null,
                hasAnimation: true,
            },
            {
                pageNumber: 4,
                text: 'With courage in her heart, Luna followed the path and discovered that the real treasure was the friends she made along the way.',
                image: 'https://images.unsplash.com/photo-1511497584788-876760111969?w=800',
                audioUrl: null,
                hasAnimation: false,
            },
        ],
    },
    {
        _id: '2',
        title: 'Space Explorers',
        description: 'Blast off with Captain Max and his crew as they discover new planets and meet alien friends.',
        coverImage: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=400',
        ageGroup: '7-9',
        readingLevel: 'intermediate',
        genre: 'science',
        author: 'Michael Chen',
        duration: 12,
        isFeatured: true,
        pages: [
            {
                pageNumber: 1,
                text: 'Captain Max prepared his spaceship for the greatest adventure of his life.',
                image: 'https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?w=800',
                audioUrl: null,
                hasAnimation: false,
            },
            {
                pageNumber: 2,
                text: 'As they zoomed past colorful planets, they received a mysterious signal.',
                image: 'https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=800',
                audioUrl: null,
                hasAnimation: true,
                videoUrl: '/videos/space-animation.html',
            },
            {
                pageNumber: 3,
                text: 'They landed on a purple planet and met friendly aliens who loved to dance!',
                image: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=800',
                audioUrl: null,
                hasAnimation: false,
            },
        ],
    },
    {
        _id: '3',
        title: 'The Brave Little Dragon',
        description: 'A heartwarming tale of a small dragon who learns that being different makes you special.',
        coverImage: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
        ageGroup: '4-6',
        readingLevel: 'beginner',
        genre: 'fantasy',
        author: 'Emma Williams',
        duration: 6,
        isFeatured: false,
        pages: [
            {
                pageNumber: 1,
                text: 'Spark was the smallest dragon in the valley, but he had the biggest heart.',
                image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800',
                audioUrl: null,
                hasAnimation: false,
            },
            {
                pageNumber: 2,
                text: 'While other dragons breathed fire, Spark could only make tiny sparks.',
                image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
                audioUrl: null,
                hasAnimation: false,
            },
            {
                pageNumber: 3,
                text: 'But when the village needed light during a storm, Spark\'s sparks saved the day!',
                image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800',
                audioUrl: null,
                hasAnimation: true,
            },
        ],
    },
    {
        _id: '4',
        title: 'Ocean Friends',
        description: 'Dive deep into the ocean and meet colorful sea creatures in this underwater adventure.',
        coverImage: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400',
        ageGroup: '0-3',
        readingLevel: 'beginner',
        genre: 'animals',
        author: 'Lisa Anderson',
        duration: 5,
        isFeatured: false,
        pages: [
            {
                pageNumber: 1,
                text: 'Splash the dolphin loved to play in the waves.',
                image: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=800',
                audioUrl: null,
                hasAnimation: false,
            },
            {
                pageNumber: 2,
                text: 'She met a friendly turtle who showed her the coral reef.',
                image: 'https://images.unsplash.com/photo-1546026423-cc4642628d2b?w=800',
                audioUrl: null,
                hasAnimation: false,
                videoUrl: '/videos/ocean-animation.html',
            },
        ],
    },
    {
        _id: '5',
        title: 'The Mystery of the Missing Cookies',
        description: 'Detective Daisy the dog solves the case of the disappearing cookies.',
        coverImage: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400',
        ageGroup: '7-9',
        readingLevel: 'intermediate',
        genre: 'mystery',
        author: 'Robert Taylor',
        duration: 10,
        isFeatured: true,
        pages: [
            {
                pageNumber: 1,
                text: 'Detective Daisy put on her detective hat. Someone had taken all the cookies!',
                image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=800',
                audioUrl: null,
                hasAnimation: false,
            },
            {
                pageNumber: 2,
                text: 'She followed the crumbs and found clues everywhere.',
                image: 'https://images.unsplash.com/photo-1504006833117-8886a355efbf?w=800',
                audioUrl: null,
                hasAnimation: false,
            },
            {
                pageNumber: 3,
                text: 'The trail led to her little brother, who wanted to share cookies with everyone!',
                image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
                audioUrl: null,
                hasAnimation: false,
            },
        ],
    },
    {
        _id: '6',
        title: 'Bedtime for Baby Bear',
        description: 'A gentle bedtime story about a baby bear getting ready for sleep.',
        coverImage: 'https://images.unsplash.com/photo-1589656966895-2f33e7653819?w=400',
        ageGroup: '0-3',
        readingLevel: 'beginner',
        genre: 'bedtime',
        author: 'Maria Garcia',
        duration: 4,
        isFeatured: false,
        pages: [
            {
                pageNumber: 1,
                text: 'Baby Bear yawned. It was time for bed.',
                image: 'https://images.unsplash.com/photo-1503066211613-c17ebc9daef0?w=800',
                audioUrl: null,
                hasAnimation: false,
            },
            {
                pageNumber: 2,
                text: 'He brushed his teeth and put on his pajamas.',
                image: 'https://images.unsplash.com/photo-1511593358241-7eea1f3c84e5?w=800',
                audioUrl: null,
                hasAnimation: false,
            },
            {
                pageNumber: 3,
                text: 'Mama Bear read him a story, and soon he was fast asleep.',
                image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800',
                audioUrl: null,
                hasAnimation: true,
            },
        ],
    },
    {
        _id: '7',
        title: 'The Rainbow Unicorn',
        description: 'Follow Sparkle the unicorn as she paints rainbows across the sky and spreads joy.',
        coverImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400',
        ageGroup: '4-6',
        readingLevel: 'beginner',
        genre: 'fantasy',
        author: 'Sophie Martinez',
        duration: 7,
        isFeatured: true,
        pages: [
            {
                pageNumber: 1,
                text: 'Sparkle the unicorn had a magical horn that could create beautiful rainbows.',
                image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800',
                audioUrl: null,
                hasAnimation: false,
            },
            {
                pageNumber: 2,
                text: 'Every morning, she would gallop through the clouds, painting the sky with colors.',
                image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
                audioUrl: null,
                hasAnimation: true,
            },
            {
                pageNumber: 3,
                text: 'Children everywhere would smile when they saw her beautiful rainbows.',
                image: 'https://images.unsplash.com/photo-1511593358241-7eea1f3c84e5?w=800',
                audioUrl: null,
                hasAnimation: false,
            },
        ],
    },
    {
        _id: '8',
        title: 'Robot\'s First Day at School',
        description: 'Beep the robot learns about friendship and fitting in on his first day at school.',
        coverImage: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400',
        ageGroup: '7-9',
        readingLevel: 'intermediate',
        genre: 'science',
        author: 'David Kim',
        duration: 9,
        isFeatured: false,
        pages: [
            {
                pageNumber: 1,
                text: 'Beep was nervous. It was his first day at school, and he was the only robot.',
                image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800',
                audioUrl: null,
                hasAnimation: false,
            },
            {
                pageNumber: 2,
                text: 'At first, the other kids were curious about his blinking lights and beeping sounds.',
                image: 'https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?w=800',
                audioUrl: null,
                hasAnimation: false,
            },
            {
                pageNumber: 3,
                text: 'But when Beep helped solve a math problem, everyone wanted to be his friend!',
                image: 'https://images.unsplash.com/photo-1504006833117-8886a355efbf?w=800',
                audioUrl: null,
                hasAnimation: true,
            },
        ],
    },
    {
        _id: '9',
        title: 'The Singing Butterfly',
        description: 'A shy butterfly discovers her beautiful voice and learns to share her gift.',
        coverImage: 'https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?w=400',
        ageGroup: '4-6',
        readingLevel: 'beginner',
        genre: 'animals',
        author: 'Emily Rose',
        duration: 6,
        isFeatured: false,
        pages: [
            {
                pageNumber: 1,
                text: 'Melody was a beautiful butterfly, but she was too shy to sing in front of others.',
                image: 'https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?w=800',
                audioUrl: null,
                hasAnimation: false,
            },
            {
                pageNumber: 2,
                text: 'One day, she heard a sad flower crying because it had no one to sing to it.',
                image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800',
                audioUrl: null,
                hasAnimation: false,
            },
            {
                pageNumber: 3,
                text: 'Melody sang her sweetest song, and soon all the garden was filled with music!',
                image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
                audioUrl: null,
                hasAnimation: true,
            },
        ],
    },
    {
        _id: '10',
        title: 'The Pirate\'s Treasure Map',
        description: 'Captain Lily and her crew search for hidden treasure on a mysterious island.',
        coverImage: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400',
        ageGroup: '7-9',
        readingLevel: 'intermediate',
        genre: 'adventure',
        author: 'Jack Morrison',
        duration: 11,
        isFeatured: true,
        pages: [
            {
                pageNumber: 1,
                text: 'Captain Lily found an old treasure map in her grandmother\'s attic.',
                image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
                audioUrl: null,
                hasAnimation: false,
            },
            {
                pageNumber: 2,
                text: 'She gathered her crew and set sail for the mysterious island marked with an X.',
                image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
                audioUrl: null,
                hasAnimation: false,
            },
            {
                pageNumber: 3,
                text: 'After solving riddles and crossing bridges, they found the treasure: a chest full of books!',
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
                audioUrl: null,
                hasAnimation: false,
            },
        ],
    },
    {
        _id: '11',
        title: 'The Friendly Monster Under the Bed',
        description: 'Tommy discovers that the monster under his bed just wants to be friends.',
        coverImage: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
        ageGroup: '4-6',
        readingLevel: 'beginner',
        genre: 'bedtime',
        author: 'Rachel Green',
        duration: 5,
        isFeatured: false,
        pages: [
            {
                pageNumber: 1,
                text: 'Tommy heard strange sounds coming from under his bed every night.',
                image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800',
                audioUrl: null,
                hasAnimation: false,
            },
            {
                pageNumber: 2,
                text: 'One night, he peeked under and found a fuzzy purple monster named Mumbles.',
                image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800',
                audioUrl: null,
                hasAnimation: false,
            },
            {
                pageNumber: 3,
                text: 'Mumbles was lonely and just wanted a friend. Now they have sleepovers every night!',
                image: 'https://images.unsplash.com/photo-1503066211613-c17ebc9daef0?w=800',
                audioUrl: null,
                hasAnimation: true,
            },
        ],
    },
    {
        _id: '12',
        title: 'The Time-Traveling Treehouse',
        description: 'Best friends discover their treehouse can travel through time to amazing places.',
        coverImage: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400',
        ageGroup: '7-9',
        readingLevel: 'intermediate',
        genre: 'adventure',
        author: 'Alex Thompson',
        duration: 13,
        isFeatured: true,
        pages: [
            {
                pageNumber: 1,
                text: 'Maya and Jake built a treehouse in the old oak tree in Maya\'s backyard.',
                image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800',
                audioUrl: null,
                hasAnimation: false,
            },
            {
                pageNumber: 2,
                text: 'When they pulled a special lever, the treehouse started to glow and spin!',
                image: 'https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=800',
                audioUrl: null,
                hasAnimation: true,
            },
            {
                pageNumber: 3,
                text: 'They visited dinosaurs, met knights in castles, and even saw the future!',
                image: 'https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?w=800',
                audioUrl: null,
                hasAnimation: false,
            },
            {
                pageNumber: 4,
                text: 'Every adventure taught them something new, and they always made it home for dinner.',
                image: 'https://images.unsplash.com/photo-1511497584788-876760111969?w=800',
                audioUrl: null,
                hasAnimation: false,
            },
        ],
    },
    {
        _id: '13',
        title: 'The Magical Paintbrush',
        description: 'A young artist discovers a paintbrush that brings her paintings to life.',
        coverImage: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=400',
        ageGroup: '7-9',
        readingLevel: 'intermediate',
        genre: 'fantasy',
        author: 'Nina Patel',
        duration: 10,
        isFeatured: false,
        pages: [
            {
                pageNumber: 1,
                text: 'Zara loved to paint, but her pictures never looked quite right.',
                image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800',
                audioUrl: null,
                hasAnimation: false,
            },
            {
                pageNumber: 2,
                text: 'At an old art shop, she found a golden paintbrush that sparkled in the light.',
                image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800',
                audioUrl: null,
                hasAnimation: false,
            },
            {
                pageNumber: 3,
                text: 'When she painted a butterfly, it flew right off the canvas!',
                image: 'https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?w=800',
                audioUrl: null,
                hasAnimation: true,
            },
            {
                pageNumber: 4,
                text: 'Zara learned that with imagination and practice, anything is possible.',
                image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
                audioUrl: null,
                hasAnimation: false,
            },
        ],
    },
    {
        _id: '14',
        title: 'The Kindness Fairy',
        description: 'A tiny fairy spreads kindness throughout the town, one good deed at a time.',
        coverImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400',
        ageGroup: '0-3',
        readingLevel: 'beginner',
        genre: 'fantasy',
        author: 'Luna Belle',
        duration: 4,
        isFeatured: false,
        pages: [
            {
                pageNumber: 1,
                text: 'Twinkle was the smallest fairy in the garden, but she had the biggest heart.',
                image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800',
                audioUrl: null,
                hasAnimation: false,
            },
            {
                pageNumber: 2,
                text: 'She helped a lost bee find its hive and shared her nectar with a thirsty bird.',
                image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800',
                audioUrl: null,
                hasAnimation: true,
            },
            {
                pageNumber: 3,
                text: 'Everyone in the garden loved Twinkle because she was always kind.',
                image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
                audioUrl: null,
                hasAnimation: false,
            },
        ],
    },
];

export const getFeaturedStories = () => {
    return dummyStories.filter(story => story.isFeatured);
};

export const getStoryById = (id) => {
    return dummyStories.find(story => story._id === id);
};

export const filterStories = (filters = {}) => {
    let filtered = [...dummyStories];

    if (filters.ageGroup) {
        filtered = filtered.filter(story => story.ageGroup === filters.ageGroup);
    }

    if (filters.readingLevel) {
        filtered = filtered.filter(story => story.readingLevel === filters.readingLevel);
    }

    if (filters.genre) {
        filtered = filtered.filter(story => story.genre === filters.genre);
    }

    if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        filtered = filtered.filter(story =>
            story.title.toLowerCase().includes(searchLower) ||
            story.description.toLowerCase().includes(searchLower) ||
            story.author.toLowerCase().includes(searchLower)
        );
    }

    return filtered;
};

export default dummyStories;
