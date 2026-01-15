import { Link, useLocation } from 'react-router-dom';
import { Home, Sparkles, PenSquare, Bell, Calendar } from 'lucide-react';

function BottomNav() {
    const location = useLocation();

    const navItems = [
        { path: '/', label: 'Home', icon: Home },
        { path: '/glowup', label: 'GlowUp', icon: Sparkles },
        { path: '/create', label: 'Post', icon: PenSquare },
        { path: '/notifications', label: 'Alerts', icon: Bell },
        { path: '/period-tracker', label: 'Period', icon: Calendar }
    ];

    return (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[var(--color-surface)] border-t border-[var(--color-border)] shadow-lg z-50">
            <div className="flex justify-around items-center h-16 max-w-screen-sm mx-auto px-2">
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    const Icon = item.icon;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex flex-col items-center justify-center flex-1 py-2 transition-colors ${isActive
                                ? 'text-[var(--color-primary)]'
                                : 'text-[var(--color-text-secondary)]'
                                }`}
                        >
                            <Icon size={22} className="mb-1" strokeWidth={isActive ? 2.5 : 2} />
                            <span className="text-xs font-medium">{item.label}</span>
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
}

export default BottomNav;
