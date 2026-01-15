import { Link } from 'react-router-dom';
import usePeriod from '../../hooks/usePeriod';

function PeriodQuickViewWidget() {
    const { getDaysUntilNextPeriod } = usePeriod();
    const daysUntil = getDaysUntilNextPeriod();

    return (
        <Link
            to="/period-tracker"
            className="block bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-5 border border-[var(--color-border)] hover:shadow-md transition-shadow"
        >
            <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-[var(--color-text-primary)] flex items-center gap-2">
                    <span>📅</span>
                    Period Tracker
                </h3>
                <span className="text-xs text-[var(--color-text-secondary)]">→</span>
            </div>

            <div className="text-center py-3">
                <p className="text-sm text-[var(--color-text-secondary)] mb-1">
                    Next period in
                </p>
                <p className="text-3xl font-bold text-[var(--color-primary)]">
                    {daysUntil > 0 ? `${daysUntil} days` : 'Today'}
                </p>
            </div>

            <div className="mt-3 pt-3 border-t border-[var(--color-border)] text-center">
                <p className="text-xs text-[var(--color-text-secondary)]">
                    Tap to log mood & symptoms
                </p>
            </div>
        </Link>
    );
}

export default PeriodQuickViewWidget;
