import { Link, useLocation } from 'react-router-dom';
import { Search, MessageCircle, Bell, User } from 'lucide-react';

function TopNavBar() {
    const location = useLocation();

    return (
        <nav className="hidden md:block fixed top-0 left-0 right-0 bg-white border-b border-[var(--color-border)] z-50 shadow-sm">
            <div className="max-w-screen-xl mx-auto px-4 h-16 flex items-center justify-between">
                {/* Logo/Brand */}
                <Link to="/" className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] flex items-center justify-center">
                        <span className="text-white font-bold text-lg">T</span>
                    </div>
                    <span className="hidden lg:block text-xl font-semibold text-[var(--color-text-primary)]">
                        Tanx
                    </span>
                </Link>

                {/* Search Bar */}
                <div className="flex-1 max-w-md mx-8">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search community..."
                            className="w-full px-4 py-2 pl-10 rounded-full bg-gray-50 border border-[var(--color-border)] focus:border-[var(--color-primary)] focus:outline-none text-sm"
                        />
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    </div>
                </div>

                {/* Right Actions */}
                <div className="flex items-center gap-4">
                    {/* Messages */}
                    <Link
                        to="/chats"
                        className={`p-2 rounded-lg transition-colors relative ${location.pathname.includes('/chat')
                            ? 'bg-[var(--color-primary-light)] text-[var(--color-primary)]'
                            : 'hover:bg-gray-100'
                            }`}
                        aria-label="Messages"
                    >
                        <MessageCircle size={22} strokeWidth={2} />
                        <span className="absolute top-1 right-1 w-2 h-2 bg-[var(--color-primary)] rounded-full"></span>
                    </Link>

                    {/* Notifications */}
                    <Link
                        to="/notifications"
                        className={`p-2 rounded-lg transition-colors relative ${location.pathname === '/notifications'
                            ? 'bg-[var(--color-primary-light)] text-[var(--color-primary)]'
                            : 'hover:bg-gray-100'
                            }`}
                        aria-label="Notifications"
                    >
                        <Bell size={22} strokeWidth={2} />
                        <span className="absolute top-1 right-1 w-2 h-2 bg-[var(--color-primary)] rounded-full"></span>
                    </Link>

                    {/* Profile */}
                    <button
                        className="flex items-center gap-2 p-1 rounded-lg hover:bg-gray-100 transition-colors"
                        aria-label="Profile menu"
                    >
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[var(--color-primary-light)] to-[var(--color-secondary-light)] flex items-center justify-center">
                            <User size={20} strokeWidth={2} className="text-[var(--color-primary)]" />
                        </div>
                        <span className="hidden lg:block text-sm font-medium text-[var(--color-text-primary)]">
                            Me
                        </span>
                    </button>
                </div>
            </div>
        </nav>
    );
}

export default TopNavBar;
