function MoodSelector({ selectedMood, onMoodChange, selectedPain, onPainChange }) {
    const moods = [
        { value: 'happy', label: 'Happy', emoji: '😊' },
        { value: 'neutral', label: 'Neutral', emoji: '😐' },
        { value: 'sad', label: 'Sad', emoji: '😢' },
        { value: 'anxious', label: 'Anxious', emoji: '😰' }
    ];

    const painLevels = [
        { value: 'none', label: 'None', emoji: '✅' },
        { value: 'light', label: 'Light', emoji: '🙂' },
        { value: 'moderate', label: 'Moderate', emoji: '😣' },
        { value: 'severe', label: 'Severe', emoji: '😖' }
    ];

    return (
        <div className="space-y-6">
            {/* Mood Section */}
            <div className="bg-white rounded-2xl p-5 border border-[var(--color-border)]">
                <h3 className="text-base font-semibold text-[var(--color-text-primary)] mb-3">
                    How are you feeling today?
                </h3>
                <div className="grid grid-cols-2 gap-2">
                    {moods.map((mood) => (
                        <button
                            key={mood.value}
                            onClick={() => onMoodChange(mood.value)}
                            className={`p-3 rounded-xl border-2 transition-all ${selectedMood === mood.value
                                    ? 'border-[var(--color-secondary)] bg-[var(--color-secondary-light)]'
                                    : 'border-[var(--color-border)] bg-white hover:border-[var(--color-secondary)]'
                                }`}
                        >
                            <div className="text-2xl mb-1">{mood.emoji}</div>
                            <div className="text-sm font-medium text-[var(--color-text-primary)]">
                                {mood.label}
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* Pain Section */}
            <div className="bg-white rounded-2xl p-5 border border-[var(--color-border)]">
                <h3 className="text-base font-semibold text-[var(--color-text-primary)] mb-3">
                    Pain level today?
                </h3>
                <div className="grid grid-cols-2 gap-2">
                    {painLevels.map((pain) => (
                        <button
                            key={pain.value}
                            onClick={() => onPainChange(pain.value)}
                            className={`p-3 rounded-xl border-2 transition-all ${selectedPain === pain.value
                                    ? 'border-[var(--color-primary)] bg-[var(--color-primary-light)]'
                                    : 'border-[var(--color-border)] bg-white hover:border-[var(--color-primary)]'
                                }`}
                        >
                            <div className="text-2xl mb-1">{pain.emoji}</div>
                            <div className="text-sm font-medium text-[var(--color-text-primary)]">
                                {pain.label}
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default MoodSelector;
