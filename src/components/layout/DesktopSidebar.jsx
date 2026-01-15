import { Link, useLocation } from 'react-router-dom';
import { Home, Sparkles, Bell, Calendar, User } from 'lucide-react';

function DesktopSidebar() {
    const location = useLocation();

    const navLinks = [
        { path: '/', label: 'Home', Icon: Home },
        { path: '/glowup', label: 'Glow Up', Icon: Sparkles },
        { path: '/notifications', label: 'Notifications', Icon: Bell },
        { path: '/period-tracker', label: 'Period Tracker', Icon: Calendar },
    ];

    return (
        <aside className="hidden lg:block w-64 sticky top-20 h-[calc(100vh-5rem)] overflow-y-auto">
            {/* Profile Card */}
            <div className="bg-white rounded-2xl p-5 mb-4 border border-[var(--color-border)] shadow-sm">
                <div className="flex flex-col items-center text-center">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[var(--color-primary-light)] to-[var(--color-secondary-light)] flex items-center justify-center mb-3">
                        <User size={32} className="text-[var(--color-primary)]" />
                    </div>
                    <h3 className="font-semibold text-[var(--color-text-primary)] mb-1">
                        Welcome Back
                    </h3>
                    <p className="text-sm text-[var(--color-text-secondary)]">
                        Member since 2026
                    </p>
                </div>

                <div className="mt-4 pt-4 border-t border-[var(--color-border)] flex justify-around text-center">
                    <div>
                        <p className="text-lg font-semibold text-[var(--color-primary)]">12</p>
                        <p className="text-xs text-[var(--color-text-secondary)]">Posts</p>
                    </div>
                    <div>
                        <p className="text-lg font-semibold text-[var(--color-secondary)]">48</p>
                        <p className="text-xs text-[var(--color-text-secondary)]">Reactions</p>
                    </div>
                </div>
            </div>

            {/* Navigation Links */}
            <nav className="bg-white rounded-2xl p-3 border border-[var(--color-border)] shadow-sm">
                {navLinks.map((link) => {
                    const isActive = location.pathname === link.path;
                    return (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl mb-1 transition-all ${isActive
                                ? 'bg-[var(--color-primary-light)] text-[var(--color-primary)] font-medium'
                                : 'text-[var(--color-text-secondary)] hover:bg-gray-50'
                                }`}
                        >
                            <link.Icon
                                size={20}
                                strokeWidth={isActive ? 2.5 : 2}
                                className="flex-shrink-0"
                            />
                            <span className="text-sm">{link.label}</span>
                        </Link>
                    );
                })}
            </nav>

            {/* Quick Actions */}
            <div className="mt-4 bg-gradient-to-br from-[var(--color-primary-light)] to-[var(--color-secondary-light)] rounded-2xl p-5 text-center">
                <p className="text-sm text-[var(--color-text-primary)] mb-3">
                    Share your thoughts
                </p>
                <Link
                    to="/create"
                    className="block w-full py-2 bg-[var(--color-primary)] text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
                >
                    Create Post
                </Link>
            </div>
        </aside>
    );
}

export default DesktopSidebar;
