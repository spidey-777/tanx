import { useState } from 'react';
import { Heart, Bookmark } from 'lucide-react';

function GlowCard({ item }) {
    const [isLiked, setIsLiked] = useState(false);
    const [isSaved, setIsSaved] = useState(false);

    // Color mapping for categories
    const categoryColors = {
        'Confidence': 'from-purple-50 to-pink-50',
        'Skincare': 'from-blue-50 to-teal-50',
        'Fashion': 'from-pink-50 to-rose-50',
        'Fitness': 'from-green-50 to-emerald-50',
    };

    const gradientClass = categoryColors[item.category] || 'from-[var(--color-primary-light)] to-[var(--color-secondary-light)]';

    return (
        <div className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 hover:-translate-y-1">
            {/* Image/Icon Area with overlay gradient */}
            <div className={`relative aspect-[4/5] bg-gradient-to-br ${gradientClass} overflow-hidden`}>
                {item.image ? (
                    <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6">
                        <div className="text-7xl mb-4 filter drop-shadow-lg">
                            {item.emoji}
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-white/40 to-transparent"></div>
                    </div>
                )}

                {/* Category Tag */}
                <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-gray-700 shadow-sm">
                        {item.category}
                    </span>
                </div>

                {/* Save Button - Top Right */}
                <button
                    onClick={() => setIsSaved(!isSaved)}
                    className={`absolute top-3 right-3 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm hover:bg-white transition-all ${isSaved ? 'text-[var(--color-secondary)]' : 'text-gray-400'
                        }`}
                    aria-label="Save"
                >
                    <Bookmark size={18} fill={isSaved ? 'currentColor' : 'none'} />
                </button>
            </div>

            {/* Content */}
            <div className="p-5">
                <h3 className="font-semibold text-lg text-gray-800 mb-2 leading-tight">
                    {item.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-2">
                    {item.description}
                </p>

                {/* Like Button - Minimal, no count shown */}
                <div className="flex items-center">
                    <button
                        onClick={() => setIsLiked(!isLiked)}
                        className={`flex items-center gap-2 text-sm font-medium transition-colors ${isLiked ? 'text-[var(--color-primary)]' : 'text-gray-500 hover:text-[var(--color-primary)]'
                            }`}
                        aria-label="Like"
                    >
                        <Heart size={18} fill={isLiked ? 'currentColor' : 'none'} />
                        <span className="text-xs">Inspire Me</span>
                    </button>
                </div>
            </div>
        </div>
    );
}

export default GlowCard;
