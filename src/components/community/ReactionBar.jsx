import { useState } from 'react';

function ReactionBar({ postId, initialReactions = { heart: 0, support: 0, hug: 0 } }) {
    const [reactions, setReactions] = useState(initialReactions);
    const [userReactions, setUserReactions] = useState({});

    const toggleReaction = (type) => {
        const hasReacted = userReactions[type];

        setReactions(prev => ({
            ...prev,
            [type]: hasReacted ? prev[type] - 1 : prev[type] + 1
        }));

        setUserReactions(prev => ({
            ...prev,
            [type]: !hasReacted
        }));
    };

    const reactionButtons = [
        { type: 'heart', icon: '❤️', label: 'Heart' },
        { type: 'support', icon: '🤗', label: 'Support' },
        { type: 'hug', icon: '🤝', label: 'Hug' }
    ];

    return (
        <div className="flex gap-4 pt-3 border-t border-[var(--color-border)]">
            {reactionButtons.map(({ type, icon, label }) => (
                <button
                    key={type}
                    onClick={() => toggleReaction(type)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm transition-all ${userReactions[type]
                            ? 'bg-[var(--color-primary-light)] text-[var(--color-primary)]'
                            : 'bg-gray-100 text-[var(--color-text-secondary)] hover:bg-gray-200'
                        }`}
                    aria-label={`${label} reaction`}
                >
                    <span>{icon}</span>
                    <span className="font-medium">{reactions[type]}</span>
                </button>
            ))}
        </div>
    );
}

export default ReactionBar;
