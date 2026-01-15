import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Send } from 'lucide-react';
import PageContainer from '../components/layout/PageContainer';
import MessageBubble from '../components/chat/MessageBubble';

function ChatRoom() {
    const navigate = useNavigate();
    const { chatId } = useParams();
    const [messageText, setMessageText] = useState('');

    // Mock chat data
    const chatInfo = {
        name: 'Mental Health Support',
        memberCount: 8
    };

    const dailyPrompt = "Today's prompt: What's one small thing that made you smile today? 🌸";

    const [messages, setMessages] = useState([
        {
            id: 1,
            sender: 'Sarah',
            content: 'Good morning everyone! Hope you all had a restful night 💕',
            time: '9:00 AM',
            isOwn: false
        },
        {
            id: 2,
            sender: 'You',
            content: 'Morning! Feeling a bit anxious today but trying to stay positive',
            time: '9:15 AM',
            isOwn: true
        },
        {
            id: 3,
            sender: 'Emma',
            content: 'Sending you strength! Remember, it\'s okay to not be okay. We\'re here for you 🤗',
            time: '9:20 AM',
            isOwn: false
        },
        {
            id: 4,
            sender: 'Lisa',
            content: 'What helps me is taking five deep breaths and journaling. Maybe try that?',
            time: '9:25 AM',
            isOwn: false
        },
        {
            id: 5,
            sender: 'You',
            content: 'Thank you both ❤️ That really means a lot',
            time: '9:30 AM',
            isOwn: true
        }
    ]);

    const handleSendMessage = (e) => {
        e.preventDefault();

        if (!messageText.trim()) return;

        const newMessage = {
            id: messages.length + 1,
            sender: 'You',
            content: messageText.trim(),
            time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
            isOwn: true
        };

        setMessages([...messages, newMessage]);
        setMessageText('');
    };

    return (
        <PageContainer showSidebars={false} className="md:pt-0 md:pb-0">
            {/* Fixed Height Container for Desktop and Mobile */}
            <div className="flex flex-col h-screen md:h-[calc(100vh-4rem)] bg-gradient-to-b from-white to-[var(--color-background)]">
                {/* Header - Fixed */}
                <header className="bg-white border-b border-[var(--color-border)] px-6 py-5 shadow-sm flex-shrink-0">
                    <div className="max-w-5xl mx-auto flex items-center gap-4">
                        <button
                            onClick={() => navigate('/chats')}
                            className="text-2xl text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors"
                            aria-label="Go back"
                        >
                            <ArrowLeft size={24} />
                        </button>
                        <div className="flex-1">
                            <h2 className="text-xl font-semibold text-[var(--color-text-primary)]">
                                {chatInfo.name}
                            </h2>
                            <p className="text-sm text-[var(--color-text-secondary)] flex items-center gap-1">
                                <span>👥</span>
                                {chatInfo.memberCount} members
                            </p>
                        </div>
                    </div>
                </header>

                {/* Messages Area - Scrollable */}
                <main className="flex-1 overflow-y-auto px-6 py-6">
                    <div className="max-w-5xl mx-auto space-y-6">
                        {/* Daily Prompt */}
                        <div className="bg-gradient-to-r from-[var(--color-primary-light)] to-[var(--color-secondary-light)] rounded-2xl p-6 text-center border border-[var(--color-border)] shadow-sm">
                            <p className="text-sm font-medium text-[var(--color-text-primary)]">
                                💭 {dailyPrompt}
                            </p>
                        </div>

                        {/* Message Bubbles */}
                        <div className="space-y-4">
                            {messages.map((message) => (
                                <MessageBubble
                                    key={message.id}
                                    message={message}
                                    isCurrentUser={message.isOwn}
                                />
                            ))}
                        </div>
                    </div>
                </main>

                {/* Message Input - Fixed at Bottom */}
                <div className="bg-white border-t border-[var(--color-border)] px-4 py-3 shadow-lg flex-shrink-0">
                    <div className="max-w-5xl mx-auto">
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
                                <Send size={18} />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </PageContainer>
    );
}

export default ChatRoom;
