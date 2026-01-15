import { useState } from 'react';

function usePosts() {
    const [posts, setPosts] = useState([
        {
            id: 1,
            author: 'Sarah M.',
            isAnonymous: false,
            timeAgo: '2h ago',
            tags: ['Mental Health'],
            content: 'Feeling overwhelmed with work today. Just wanted to share that it\'s okay to take breaks. You\'re doing amazing! 💕',
            reactions: { heart: 24, support: 18, hug: 12 }
        },
        {
            id: 2,
            author: 'Anonymous',
            isAnonymous: true,
            timeAgo: '5h ago',
            tags: ['Relationships'],
            content: 'Finally ended a toxic relationship. It was hard but I feel so much lighter. To anyone going through the same - you deserve better.',
            reactions: { heart: 89, support: 56, hug: 43 }
        },
        {
            id: 3,
            author: 'Emily R.',
            isAnonymous: false,
            timeAgo: '8h ago',
            tags: ['Glow Up', 'Wellness'],
            content: 'Started my morning routine: 5 min meditation, skincare, and journaling. Small steps but I already feel more grounded!',
            reactions: { heart: 42, support: 31, hug: 8 }
        },
        {
            id: 4,
            author: 'Anonymous',
            isAnonymous: true,
            timeAgo: '12h ago',
            tags: ['Health'],
            content: 'Struggled with accepting my body for years. Today I wore that dress I was afraid to wear. Baby steps count! 🌸',
            reactions: { heart: 156, support: 94, hug: 67 }
        },
        {
            id: 5,
            author: 'Maya K.',
            isAnonymous: false,
            timeAgo: '1d ago',
            tags: ['Career'],
            content: 'Got promoted today! Remember: asking for what you deserve isn\'t being demanding, it\'s knowing your worth. Keep pushing! 💪',
            reactions: { heart: 203, support: 142, hug: 28 }
        }
    ]);

    const [activeFilter, setActiveFilter] = useState('All');

    const addPost = (postData) => {
        const newPost = {
            id: Date.now(),
            author: postData.isAnonymous ? 'Anonymous' : 'You',
            isAnonymous: postData.isAnonymous,
            timeAgo: 'Just now',
            tags: [postData.category],
            content: postData.content,
            reactions: { heart: 0, support: 0, hug: 0 }
        };

        setPosts(prev => [newPost, ...prev]);
    };

    const filteredPosts = activeFilter === 'All'
        ? posts
        : posts.filter(post => post.tags.includes(activeFilter));

    return {
        posts: filteredPosts,
        allPosts: posts,
        addPost,
        activeFilter,
        setActiveFilter
    };
}

export default usePosts;
