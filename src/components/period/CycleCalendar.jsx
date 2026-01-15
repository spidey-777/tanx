function CycleCalendar({ isPeriodDay, isPredictedPeriodDay }) {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();

    // Get first day of month and number of days
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    // Generate calendar days
    const calendarDays = [];

    // Empty cells for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
        calendarDays.push(null);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        calendarDays.push(day);
    }

    const isToday = (day) => {
        return day === today.getDate();
    };

    const getDayStyle = (day) => {
        if (!day) return '';

        const date = new Date(year, month, day);
        const isPeriod = isPeriodDay(date);
        const isPredicted = isPredictedPeriodDay(date);
        const isCurrentDay = isToday(day);

        if (isPeriod) {
            return 'bg-[var(--color-primary)] text-white';
        } else if (isPredicted) {
            return 'bg-[var(--color-primary-light)] text-[var(--color-primary)]';
        } else if (isCurrentDay) {
            return 'border-2 border-[var(--color-primary)] text-[var(--color-primary)] font-bold';
        }
        return 'text-[var(--color-text-primary)]';
    };

    return (
        <div className="bg-white rounded-2xl p-4 border border-[var(--color-border)]">
            {/* Month/Year Header */}
            <div className="text-center mb-4">
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">
                    {monthNames[month]} {year}
                </h3>
            </div>

            {/* Day Names */}
            <div className="grid grid-cols-7 gap-1 mb-2">
                {dayNames.map((day) => (
                    <div
                        key={day}
                        className="text-center text-xs font-medium text-[var(--color-text-secondary)] py-1"
                    >
                        {day}
                    </div>
                ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1">
                {calendarDays.map((day, index) => (
                    <div
                        key={index}
                        className={`aspect-square flex items-center justify-center text-sm rounded-lg transition-colors ${day ? getDayStyle(day) : ''
                            }`}
                    >
                        {day || ''}
                    </div>
                ))}
            </div>

            {/* Legend */}
            <div className="mt-4 flex flex-wrap gap-3 text-xs">
                <div className="flex items-center gap-1.5">
                    <div className="w-4 h-4 rounded bg-[var(--color-primary)]" />
                    <span className="text-[var(--color-text-secondary)]">Period</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <div className="w-4 h-4 rounded bg-[var(--color-primary-light)]" />
                    <span className="text-[var(--color-text-secondary)]">Predicted</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <div className="w-4 h-4 rounded border-2 border-[var(--color-primary)]" />
                    <span className="text-[var(--color-text-secondary)]">Today</span>
                </div>
            </div>
        </div>
    );
}

export default CycleCalendar;
