function ChatListItem({ chat, onClick }) {
    return (
        <button
            onClick={onClick}
            className="w-full text-left p-4 bg-white rounded-xl border border-[var(--color-border)] hover:border-[var(--color-primary)] transition-colors mb-3"
        >
            <div className="flex items-start gap-3">
                {/* Avatar */}
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--color-primary-light)] to-[var(--color-secondary-light)] flex items-center justify-center text-xl flex-shrink-0">
                    {chat.isGroup ? '👥' : '💬'}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between mb-1">
                        <h3 className="font-semibold text-[var(--color-text-primary)] truncate">
                            {chat.name}
                        </h3>
                        <span className="text-xs text-[var(--color-text-secondary)] ml-2 flex-shrink-0">
                            {chat.timestamp}
                        </span>
                    </div>

                    {chat.isGroup && (
                        <p className="text-xs text-[var(--color-text-secondary)] mb-1">
                            {chat.memberCount} members
                        </p>
                    )}

                    <p className="text-sm text-[var(--color-text-secondary)] truncate">
                        {chat.lastMessage}
                    </p>
                </div>
            </div>
        </button>
    );
}

export default ChatListItem;
