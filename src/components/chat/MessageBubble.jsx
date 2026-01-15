function MessageBubble({ message, isCurrentUser }) {
    return (
        <div className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'} mb-4`}>
            <div className={`max-w-[75%] ${isCurrentUser ? 'items-end' : 'items-start'} flex flex-col`}>
                {!isCurrentUser && (
                    <span className="text-xs text-[var(--color-text-secondary)] mb-1 px-3">
                        {message.sender}
                    </span>
                )}

                <div
                    className={`px-4 py-3 rounded-2xl ${isCurrentUser
                        ? 'bg-[var(--color-primary)] text-white rounded-br-sm'
                        : 'bg-white border border-[var(--color-border)] text-[var(--color-text-primary)] rounded-bl-sm'
                        }`}
                >
                    <p className="text-sm leading-relaxed">{message.content}</p>
                </div>

                <span className="text-xs text-[var(--color-text-secondary)] mt-1 px-3">
                    {message.time}
                </span>
            </div>
        </div>
    );
}

export default MessageBubble;
