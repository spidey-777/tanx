import PageContainer from '../components/layout/PageContainer';
import CycleCalendar from '../components/period/CycleCalendar';
import MoodSelector from '../components/period/MoodSelector';
import usePeriod from '../hooks/usePeriod';

function PeriodTracker() {
    const {
        getDaysUntilNextPeriod,
        isPeriodDay,
        isPredictedPeriodDay,
        setTodayMood,
        setTodayPain,
        getTodayMood,
        getTodayPain
    } = usePeriod();

    const daysUntilNext = getDaysUntilNextPeriod();

    const healthTips = [
        'Stay hydrated - aim for 8 glasses of water daily',
        'Gentle exercise like walking or yoga can help with cramps',
        'Iron-rich foods support your body during menstruation',
        'Prioritize rest and listen to your body\'s needs'
    ];

    return (
        <PageContainer>
            {/* Header */}
            <header className="sticky top-0 bg-[var(--color-background)] z-10 pb-4 pt-6 px-4">
                <h1 className="text-2xl font-bold text-[var(--color-text-primary)] mb-2">
                    Period Tracker
                </h1>

                {/* Next Period Prediction */}
                <div className="bg-gradient-to-r from-[var(--color-primary-light)] to-[var(--color-secondary-light)] rounded-xl p-4">
                    <p className="text-sm text-[var(--color-text-secondary)] mb-1">
                        Next period in
                    </p>
                    <p className="text-2xl font-bold text-[var(--color-primary)]">
                        {daysUntilNext > 0 ? `${daysUntilNext} days` : 'Today'}
                    </p>
                </div>
            </header>

            {/* Main Content */}
            <main className="px-4 space-y-6">
                {/* Calendar */}
                <CycleCalendar
                    isPeriodDay={isPeriodDay}
                    isPredictedPeriodDay={isPredictedPeriodDay}
                />

                {/* Mood & Pain Selector */}
                <MoodSelector
                    selectedMood={getTodayMood()}
                    onMoodChange={setTodayMood}
                    selectedPain={getTodayPain()}
                    onPainChange={setTodayPain}
                />

                {/* Health Tips */}
                <div className="bg-white rounded-2xl p-5 border border-[var(--color-border)]">
                    <div className="flex items-center gap-2 mb-3">
                        <span className="text-xl">💡</span>
                        <h3 className="text-base font-semibold text-[var(--color-text-primary)]">
                            Health Tips
                        </h3>
                    </div>
                    <ul className="space-y-2">
                        {healthTips.map((tip, index) => (
                            <li
                                key={index}
                                className="text-sm text-[var(--color-text-secondary)] flex items-start gap-2"
                            >
                                <span className="text-[var(--color-primary)] mt-0.5">•</span>
                                <span>{tip}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Privacy Notice */}
                <div className="bg-[var(--color-secondary-light)] rounded-xl p-4 text-center">
                    <p className="text-xs text-[var(--color-text-secondary)]">
                        🔒 Your period data is private and stored only on your device
                    </p>
                </div>
            </main>
        </PageContainer>
    );
}

export default PeriodTracker;
