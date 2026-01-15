import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PageContainer from '../components/layout/PageContainer';
import ChatListItem from '../components/chat/ChatListItem';
import MessageBubble from '../components/chat/MessageBubble';

function Chats() {
    const navigate = useNavigate();
    const { chatId } = useParams();
    const [searchQuery, setSearchQuery] = useState('');
    const [messageText, setMessageText] = useState('');

    // Convert chatId from URL param to number, or null if not present
    const selectedChatId = chatId ? parseInt(chatId) : null;

    const chats = [
        {
            id: 1,
            name: 'Mental Health Support',
            isGroup: true,
            memberCount: 8,
            lastMessage: 'Sarah: Thank you all for the kind words today 💕',
            timestamp: '10m ago'
        },
        {
            id: 2,
            name: 'New Moms Circle',
            isGroup: true,
            memberCount: 6,
            lastMessage: 'Emma: Anyone else struggling with sleep schedules?',
            timestamp: '1h ago'
        },
        {
            id: 3,
            name: 'Career Women Network',
            isGroup: true,
            memberCount: 10,
            lastMessage: 'Lisa: Just got my promotion! 🎉',
            timestamp: '3h ago'
        },
        {
            id: 4,
            name: 'Self-Care Sunday',
            isGroup: true,
            memberCount: 7,
            lastMessage: 'Maya: Sharing my favorite meditation app...',
            timestamp: '5h ago'
        },
        {
            id: 5,
            name: 'Fitness Journey',
            isGroup: true,
            memberCount: 9,
            lastMessage: "You: Let's do this together! 💪",
            timestamp: 'Yesterday'
        },
        {
            id: 6,
            name: 'Book Club',
            isGroup: true,
            memberCount: 5,
            lastMessage: 'Rachel: Finished the chapter, thoughts?',
            timestamp: '2d ago'
        }
    ];

    // Stateful messages - initialize with preview data
    const initialMessages = {
        1: [
            {
                id: 1,
                sender: 'Emma',
                content: "Just wanted to share something positive today - I finally talked to my therapist about the panic attacks!",
                time: '10:30 AM',
                isOwn: false,
            },
            {
                id: 2,
                sender: 'You',
                content: "That's amazing Emma! I'm so proud of you for taking that step 💕",
                time: '10:31 AM',
                isOwn: true,
            },
            {
                id: 3,
                sender: 'Sarah',
                content: "You're doing great! Keep going 💪",
                time: '10:33 AM',
                isOwn: false,
            },
        ],
    };

    const [allMessages, setAllMessages] = useState(initialMessages);

    const filteredChats = chats.filter(chat =>
        chat.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const selectedChat = chats.find((chat) => chat.id === selectedChatId);
    const messages = allMessages[selectedChatId] || [];

    // Handle send message
    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!messageText.trim() || !selectedChatId) return;

        const newMessage = {
            id: (messages.length || 0) + 1,
            sender: 'You',
            content: messageText.trim(),
            time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
            isOwn: true  // This makes the message appear on the right with primary color
        };

        setAllMessages(prev => ({
            ...prev,
            [selectedChatId]: [...(prev[selectedChatId] || []), newMessage]
        }));

        setMessageText('');
    };

    return (
        <PageContainer showSidebars={false} className="md:pt-0">
            {/* Mobile View */}
            <div className="md:hidden">
                <header className="sticky top-0 bg-[var(--color-background)] z-10 pb-4 pt-6 px-4">
                    <h1 className="text-2xl font-bold text-[var(--color-text-primary)] mb-4">
                        Chats
                    </h1>
                    <div className="relative">
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search conversations..."
                            className="w-full px-4 py-3 pl-11 rounded-xl border-2 border-[var(--color-border)] focus:border-[var(--color-primary)] focus:outline-none bg-white"
                        />
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg">
                            🔍
                        </span>
                    </div>
                </header>

                <main className="px-4">
                    {filteredChats.length === 0 ? (
                        <div className="text-center py-12">
                            <p className="text-[var(--color-text-secondary)]">
                                No chats found
                            </p>
                        </div>
                    ) : (
                        filteredChats.map((chat) => (
                            <ChatListItem
                                key={chat.id}
                                chat={chat}
                                onClick={() => navigate(`/chat/${chat.id}`)}
                            />
                        ))
                    )}
                </main>
            </div>

            {/* Desktop View - Fixed Height with Independent Scrolling */}
            <div className="hidden md:flex md:fixed md:inset-0 md:top-16 md:max-w-screen-2xl md:mx-auto md:left-0 md:right-0">
                {/* Left: Chat List Panel - Fixed Width, Independently Scrollable */}
                <div className="w-[380px] border-r border-[var(--color-border)] bg-white flex flex-col flex-shrink-0">
                    {/* Header - Fixed */}
                    <div className="p-6 border-b border-[var(--color-border)] flex-shrink-0">
                        <h1 className="text-3xl font-bold text-[var(--color-text-primary)] mb-5">
                            Messages
                        </h1>
                        <div className="relative">
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search conversations..."
                                className="w-full px-4 py-2.5 pl-10 rounded-lg bg-gray-50 border border-[var(--color-border)] focus:border-[var(--color-primary)] focus:outline-none text-sm transition-colors"
                            />
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                                🔍
                            </span>
                        </div>
                    </div>

                    {/* Chat List - Scrollable */}
                    <div className="flex-1 overflow-y-auto">
                        {filteredChats.map((chat) => (
                            <div
                                key={chat.id}
                                onClick={() => navigate(`/chats/${chat.id}`)}
                                className={`cursor-pointer transition-colors border-b border-gray-100 ${selectedChatId === chat.id
                                    ? 'bg-[var(--color-primary-light)] border-l-4 border-l-[var(--color-primary)]'
                                    : 'hover:bg-gray-50 border-l-4 border-l-transparent'
                                    }`}
                            >
                                <ChatListItem chat={chat} />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right: Chat Preview Panel - Flex Grow, Independently Scrollable */}
                <div className="flex-1 bg-gradient-to-b from-white to-[var(--color-background)] flex flex-col overflow-hidden">
                    {selectedChat ? (
                        <>
                            {/* Chat Header - Fixed */}
                            <div className="bg-white border-b border-[var(--color-border)] px-8 py-5 shadow-sm flex-shrink-0">
                                <div className="max-w-4xl mx-auto">
                                    <h2 className="text-xl font-semibold text-[var(--color-text-primary)] mb-1">
                                        {selectedChat.name}
                                    </h2>
                                    <p className="text-sm text-[var(--color-text-secondary)] flex items-center gap-2">
                                        <span>👥</span>
                                        {selectedChat.memberCount} members
                                    </p>
                                </div>
                            </div>

                            {/* Messages Preview - Scrollable */}
                            <div className="flex-1 overflow-y-auto px-8 py-6">
                                <div className="max-w-4xl mx-auto space-y-6">
                                    {/* Daily Prompt */}
                                    <div className="bg-gradient-to-r from-[var(--color-primary-light)] to-[var(--color-secondary-light)] rounded-2xl p-5 text-center border border-[var(--color-border)]">
                                        <p className="text-sm font-medium text-[var(--color-text-primary)]">
                                            💭 Today's Prompt: <span className="font-semibold">What's one small thing that made you smile today?</span> 🌸
                                        </p>
                                    </div>

                                    {/* Message Bubbles */}
                                    <div className="space-y-4">
                                        {messages.length > 0 ? (
                                            messages.map((message) => (
                                                <MessageBubble key={message.id} message={message} isCurrentUser={message.isOwn} />
                                            ))
                                        ) : (
                                            <div className="text-center py-12">
                                                <div className="text-5xl mb-3">💬</div>
                                                <p className="text-[var(--color-text-secondary)]">
                                                    No recent messages
                                                </p>
                                            </div>
                                        )}
                                    </div>


                                </div>
                            </div>

                            {/* Message Input - Fixed at Bottom */}
                            <div className="bg-white border-t border-[var(--color-border)] px-4 py-3 shadow-lg flex-shrink-0">
                                <div className="max-w-4xl mx-auto">
                                    <form onSubmit={handleSendMessage} className="flex gap-2 items-center">
                                        <input
                                            type="text"
                                            value={messageText}
                                            onChange={(e) => setMessageText(e.target.value)}
                                            placeholder="Type your message..."
                                            className="flex-1 px-4 py-2.5 rounded-full border-2 border-[var(--color-border)] focus:border-[var(--color-primary)] focus:outline-none bg-gray-50 transition-colors text-sm"
                                        />
                                        <button
                                            type="submit"
                                            disabled={!messageText.trim()}
                                            className="w-10 h-10 flex-shrink-0 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center hover:opacity-90 transition-opacity shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                                            aria-label="Send message"
                                        >
                                            ➤
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="flex-1 flex items-center justify-center">
                            <div className="text-center">
                                <div className="text-7xl mb-5">💬</div>
                                <p className="text-2xl font-semibold text-[var(--color-text-primary)] mb-2">
                                    Your Messages
                                </p>
                                <p className="text-[var(--color-text-secondary)]">
                                    Select a chat to view the conversation
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </PageContainer>
    );
}

export default Chats;
