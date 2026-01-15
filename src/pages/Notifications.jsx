import PageContainer from '../components/layout/PageContainer';

function Notifications() {
    const notifications = [
        {
            id: 1,
            type: 'reply',
            icon: '💬',
            message: 'Sarah replied to your post in Mental Health',
            content: '"I totally understand how you feel..."',
            time: '10 minutes ago',
            unread: true
        },
        {
            id: 2,
            type: 'reaction',
            icon: '❤️',
            message: 'Your post received 12 new reactions',
            content: null,
            time: '1 hour ago',
            unread: true
        },
        {
            id: 3,
            type: 'invite',
            icon: '👥',
            message: 'Emma invited you to "Career Women Network"',
            content: null,
            time: '3 hours ago',
            unread: false
        },
        {
            id: 4,
            type: 'reaction',
            icon: '🤗',
            message: 'Lisa and 5 others sent you support',
            content: null,
            time: '5 hours ago',
            unread: false
        },
        {
            id: 5,
            type: 'moderator',
            icon: '⚠️',
            message: 'Community Guidelines Reminder',
            content: 'Thank you for being a respectful member of our community',
            time: 'Yesterday',
            unread: false
        },
        {
            id: 6,
            type: 'reply',
            icon: '💬',
            message: 'New comment on "Struggling with anxiety"',
            content: '"You\'re not alone in this journey..."',
            time: '2 days ago',
            unread: false
        },
        {
            id: 7,
            type: 'invite',
            icon: '👥',
            message: 'Maya invited you to "Self-Care Sunday"',
            content: null,
            time: '3 days ago',
            unread: false
        }
    ];

    const getNotificationStyle = (type) => {
        const styles = {
            reply: 'bg-blue-50 border-blue-200',
            reaction: 'bg-pink-50 border-pink-200',
            invite: 'bg-purple-50 border-purple-200',
            moderator: 'bg-yellow-50 border-yellow-200'
        };
        return styles[type] || 'bg-gray-50 border-gray-200';
    };

    return (
        <PageContainer>
            {/* Header */}
            <header className="sticky top-0 bg-[var(--color-background)] z-10 pb-4 pt-6 px-4">
                <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
                    Notifications
                </h1>
            </header>

            {/* Notifications List */}
            <main className="px-4">
                {notifications.map((notification) => (
                    <div
                        key={notification.id}
                        className={`mb-3 p-4 rounded-xl border transition-colors ${notification.unread
                                ? 'bg-white border-[var(--color-primary)]'
                                : 'bg-white border-[var(--color-border)]'
                            }`}
                    >
                        <div className="flex gap-3">
                            {/* Icon */}
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${getNotificationStyle(notification.type)}`}>
                                <span className="text-lg">{notification.icon}</span>
                            </div>

                            {/* Content */}
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-[var(--color-text-primary)] mb-1">
                                    {notification.message}
                                </p>

                                {notification.content && (
                                    <p className="text-sm text-[var(--color-text-secondary)] italic mb-2">
                                        {notification.content}
                                    </p>
                                )}

                                <div className="flex items-center gap-2">
                                    <span className="text-xs text-[var(--color-text-secondary)]">
                                        {notification.time}
                                    </span>
                                    {notification.unread && (
                                        <span className="w-2 h-2 rounded-full bg-[var(--color-primary)]" />
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </main>
        </PageContainer>
    );
}

export default Notifications;
