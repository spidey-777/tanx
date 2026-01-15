function TrendingTopicsWidget() {
    const topics = [
        { tag: 'Mental Health', count: 234, color: 'bg-purple-100 text-purple-600' },
        { tag: 'Self Care', count: 189, color: 'bg-pink-100 text-pink-600' },
        { tag: 'Wellness', count: 156, color: 'bg-green-100 text-green-600' },
        { tag: 'Relationships', count: 142, color: 'bg-blue-100 text-blue-600' },
        { tag: 'Career', count: 98, color: 'bg-yellow-100 text-yellow-600' },
    ];

    return (
        <div className="bg-white rounded-2xl p-5 border border-[var(--color-border)] shadow-sm mb-4">
            <h3 className="font-semibold text-[var(--color-text-primary)] mb-3 flex items-center gap-2">
                <span>🔥</span>
                Trending Topics
            </h3>
            <div className="space-y-2">
                {topics.map((topic, index) => (
                    <button
                        key={index}
                        className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 transition-colors text-left"
                    >
                        <div className="flex items-center gap-2">
                            <span className="text-lg">#{index + 1}</span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${topic.color}`}>
                                {topic.tag}
                            </span>
                        </div>
                        <span className="text-xs text-[var(--color-text-secondary)]">
                            {topic.count} posts
                        </span>
                    </button>
                ))}
            </div>
        </div>
    );
}

export default TrendingTopicsWidget;
