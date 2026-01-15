import { useState, useEffect } from 'react';

function DailyAffirmationWidget() {
    const affirmations = [
        "You are worthy of love and respect 💕",
        "Your feelings are valid and important 🌸",
        "You are stronger than you know 💪",
        "Taking care of yourself isn't selfish ✨",
        "You deserve happiness and peace 🌺",
        "Your voice matters and deserves to be heard 🎤",
        "You are enough, just as you are 🦋",
        "Progress, not perfection 🌟"
    ];

    const [currentAffirmation, setCurrentAffirmation] = useState(0);

    useEffect(() => {
        // Rotate affirmations daily based on current day
        const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
        setCurrentAffirmation(dayOfYear % affirmations.length);
    }, []);

    return (
        <div className="bg-gradient-to-br from-[var(--color-primary-light)] to-[var(--color-secondary-light)] rounded-2xl p-5 mb-4 text-center">
            <h3 className="font-semibold text-[var(--color-text-primary)] mb-3">
                Daily Affirmation
            </h3>
            <p className="text-[var(--color-text-primary)] leading-relaxed text-sm">
                {affirmations[currentAffirmation]}
            </p>
            <p className="text-xs text-[var(--color-text-secondary)] mt-3">
                Come back tomorrow for a new message
            </p>
        </div>
    );
}

export default DailyAffirmationWidget;
