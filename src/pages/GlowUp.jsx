import { useState } from 'react';
import PageContainer from '../components/layout/PageContainer';
import GlowCard from '../components/glowup/GlowCard';

function GlowUp() {
    const [activeCategory, setActiveCategory] = useState('All');

    const categories = ['All', 'Confidence', 'Skincare', 'Fashion', 'Fitness'];

    const glowItems = [
        {
            id: 1,
            category: 'Confidence',
            title: 'Daily Affirmations Practice',
            description: 'Start each morning by writing 3 things you love about yourself. Build self-compassion through consistent positive self-talk.',
            emoji: '✨',
            likes: 234
        },
        {
            id: 2,
            category: 'Skincare',
            title: 'Glass Skin Routine',
            description: 'Achieve radiant, dewy skin with gentle cleansing, hydrating essence, and nourishing moisturizer for that natural glow.',
            emoji: '💎',
            likes: 567
        },
        {
            id: 3,
            category: 'Fashion',
            title: 'Capsule Wardrobe Essentials',
            description: 'Curate a minimalist closet with versatile, quality pieces that make you feel confident and effortlessly put-together.',
            emoji: '👗',
            likes: 189
        },
        {
            id: 4,
            category: 'Fitness',
            title: 'Mindful Morning Movement',
            description: '10 minutes of gentle yoga and stretching to wake up your body, increase flexibility, and set positive intentions.',
            emoji: '🧘‍♀️',
            likes: 423
        },
        {
            id: 5,
            category: 'Confidence',
            title: 'Power Posing Ritual',
            description: 'Stand tall in a confident pose for 2 minutes before important moments. Body language shapes how you feel inside.',
            emoji: '💪',
            likes: 312
        },
        {
            id: 6,
            category: 'Skincare',
            title: 'Hydration & Glow',
            description: 'Drink water consistently throughout the day and use a refreshing face mist for naturally dewy, healthy skin.',
            emoji: '💧',
            likes: 445
        },
        {
            id: 7,
            category: 'Fashion',
            title: 'Personal Color Palette',
            description: 'Discover colors that complement your natural undertones and make you feel radiant and confident.',
            emoji: '🎨',
            likes: 278
        },
        {
            id: 8,
            category: 'Fitness',
            title: 'Walking Meditation',
            description: 'Combine gentle movement with mindfulness. Take a peaceful walk while listening to inspiring podcasts or music.',
            emoji: '🌸',
            likes: 356
        }
    ];

    const filteredItems = activeCategory === 'All'
        ? glowItems
        : glowItems.filter(item => item.category === activeCategory);

    return (
        <PageContainer>
            {/* Mobile Header */}
            <header className="md:hidden bg-gradient-to-b from-[var(--color-background)] to-transparent pb-4 pt-6 px-4">
                <div className="mb-6">
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">
                        Glow Up ✨
                    </h1>
                    <p className="text-sm text-gray-600">
                        Inspiration for your journey to confidence and self-love
                    </p>
                </div>

                {/* Category Filter Pills */}
                <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all shadow-sm ${activeCategory === category
                                ? 'bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] text-white shadow-md'
                                : 'bg-white text-gray-700 border border-gray-200 hover:border-[var(--color-secondary)] hover:shadow'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </header>

            {/* Desktop Header */}
            <header className="hidden md:block bg-gradient-to-b from-white to-[var(--color-background)] border-b border-gray-100 py-12 px-6 mb-8">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-8">
                        <h1 className="text-5xl font-bold text-gray-800 mb-3">
                            Glow Up ✨
                        </h1>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Curated inspiration for confidence, wellness, and self-love. Your journey, your pace.
                        </p>
                    </div>

                    {/* Category Filter Pills */}
                    <div className="flex gap-3 justify-center flex-wrap">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`px-8 py-3 rounded-full text-sm font-medium transition-all shadow-sm ${activeCategory === category
                                    ? 'bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] text-white shadow-lg scale-105'
                                    : 'bg-white text-gray-700 border border-gray-200 hover:border-[var(--color-secondary)] hover:shadow-md hover:scale-105'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </header>

            {/* Cards Grid - 2 columns on all screen sizes */}
            <main className="px-4 md:px-6 pb-8">
                <div className="max-w-5xl mx-auto">
                    <div className="grid grid-cols-2 gap-4 md:gap-8">
                        {filteredItems.map((item) => (
                            <GlowCard key={item.id} item={item} />
                        ))}
                    </div>

                    {/* Empty State */}
                    {filteredItems.length === 0 && (
                        <div className="text-center py-16">
                            <div className="text-6xl mb-4">🌸</div>
                            <p className="text-gray-600">
                                No items in this category yet
                            </p>
                        </div>
                    )}
                </div>
            </main>

            <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
        </PageContainer>
    );
}

export default GlowUp;
