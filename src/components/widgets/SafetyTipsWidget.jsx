function SafetyTipsWidget() {
    const tips = [
        { icon: '🛡️', text: 'Use Report feature for inappropriate content', link: '#' },
        { icon: '🚫', text: 'Block users who make you uncomfortable', link: '#' },
        { icon: '📋', text: 'Read Community Guidelines', link: '#' },
        { icon: '💬', text: 'Mental Health Resources', link: '#' },
    ];

    return (
        <div className="bg-white rounded-2xl p-5 border border-[var(--color-border)] shadow-sm mb-4">
            <h3 className="font-semibold text-[var(--color-text-primary)] mb-3 flex items-center gap-2">
                <span>🔒</span>
                Safety & Support
            </h3>
            <div className="space-y-3">
                {tips.map((tip, index) => (
                    <a
                        key={index}
                        href={tip.link}
                        className="flex items-start gap-2 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors"
                    >
                        <span className="text-base flex-shrink-0">{tip.icon}</span>
                        <span>{tip.text}</span>
                    </a>
                ))}
            </div>
        </div>
    );
}

export default SafetyTipsWidget;
