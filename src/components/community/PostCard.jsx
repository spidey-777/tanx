import { useState } from 'react';
import ReactionBar from './ReactionBar';

function PostCard({ post }) {
    const [showMenu, setShowMenu] = useState(false);

    const getTagColor = (tag) => {
        const colors = {
            'Mental Health': 'bg-[var(--color-secondary-light)] text-[var(--color-secondary)]',
            'Relationships': 'bg-pink-100 text-pink-600',
            'Glow Up': 'bg-purple-100 text-purple-600',
            'Health': 'bg-green-100 text-green-600',
            'Career': 'bg-blue-100 text-blue-600',
            'Wellness': 'bg-yellow-100 text-yellow-600'
        };
        return colors[tag] || 'bg-gray-100 text-gray-600';
    };

    return (
        <article className="bg-[var(--color-surface)] rounded-2xl p-5 mb-4 shadow-sm border border-[var(--color-border)]">
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                    {post.isAnonymous ? (
                        <>
                            <span className="text-lg">🎭</span>
                            <span className="font-medium text-[var(--color-text-secondary)]">Anonymous</span>
                        </>
                    ) : (
                        <>
                            <div className="w-8 h-8 rounded-full bg-[var(--color-primary-light)] flex items-center justify-center text-sm font-semibold text-[var(--color-primary)]">
                                {post.author.charAt(0).toUpperCase()}
                            </div>
                            <span className="font-medium text-[var(--color-text-primary)]">{post.author}</span>
                        </>
                    )}
                    <span className="text-xs text-[var(--color-text-secondary)]">• {post.timeAgo}</span>
                </div>

                <div className="relative">
                    <button
                        onClick={() => setShowMenu(!showMenu)}
                        className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] p-1"
                        aria-label="Post options"
                    >
                        ⋮
                    </button>

                    {showMenu && (
                        <div className="absolute right-0 top-8 bg-white rounded-lg shadow-lg border border-[var(--color-border)] py-1 w-32 z-10">
                            <button className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm text-[var(--color-text-primary)]">
                                Report
                            </button>
                            <button className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm text-[var(--color-error)]">
                                Block
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-3">
                    {post.tags.map((tag, index) => (
                        <span
                            key={index}
                            className={`px-3 py-1 rounded-full text-xs font-medium ${getTagColor(tag)}`}
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            )}

            {/* Content */}
            <p className="text-[var(--color-text-primary)] leading-relaxed mb-4">
                {post.content}
            </p>

            {/* Reaction Bar */}
            <ReactionBar postId={post.id} initialReactions={post.reactions} />
        </article>
    );
}

export default PostCard;
