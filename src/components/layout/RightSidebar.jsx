import SafetyTipsWidget from '../widgets/SafetyTipsWidget';
import DailyAffirmationWidget from '../widgets/DailyAffirmationWidget';
import TrendingTopicsWidget from '../widgets/TrendingTopicsWidget';
import PeriodQuickViewWidget from '../widgets/PeriodQuickViewWidget';

function RightSidebar() {
    return (
        <aside className="hidden md:block w-80 lg:w-96 sticky top-20 h-[calc(100vh-5rem)] overflow-y-auto">
            <div className="space-y-4">
                <DailyAffirmationWidget />
                <PeriodQuickViewWidget />
                <TrendingTopicsWidget />
                <SafetyTipsWidget />
            </div>

            {/* Footer */}
            <div className="mt-6 text-center text-xs text-[var(--color-text-secondary)] pb-4">
                <p>🔒 Safe Space • Women Only</p>
                <p className="mt-1">© 2026 Tanx</p>
            </div>
        </aside>
    );
}

export default RightSidebar;
