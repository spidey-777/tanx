import { useNavigate } from 'react-router-dom';
import { Search, MessageCircle, User } from 'lucide-react';
import PageContainer from '../components/layout/PageContainer';
import PostCard from '../components/community/PostCard';
import usePosts from '../hooks/usePosts';

function Home() {
    const navigate = useNavigate();
    const { posts, activeFilter, setActiveFilter } = usePosts();

    const filters = ['All', 'Mental Health', 'Relationships', 'Glow Up', 'Health', 'Career', 'Wellness'];

    return (
        <PageContainer>
            {/* Header */}
            <header className="md:hidden sticky top-0 bg-[var(--color-background)] z-10 pb-4 pt-6 px-4">
                {/* Top Bar with Logo, Profile, Search, and Message */}
                <div className="flex items-center gap-3 mb-4">
                    {/* Tanx Logo */}
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold text-lg">T</span>
                    </div>

                    {/* Profile Icon */}
                    <button
                        className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--color-primary-light)] to-[var(--color-secondary-light)] flex items-center justify-center flex-shrink-0"
                        aria-label="Profile"
                    >
                        <User size={20} strokeWidth={2} className="text-[var(--color-primary)]" />
                    </button>

                    {/* Search Bar */}
                    <div className="flex-1 relative">
                        <input
                            type="text"
                            placeholder="Search community..."
                            className="w-full px-4 py-2 pl-10 rounded-full bg-white border border-[var(--color-border)] focus:border-[var(--color-primary)] focus:outline-none text-sm"
                        />
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    </div>

                    {/* Message Icon */}
                    <button
                        onClick={() => navigate('/chats')}
                        className="w-10 h-10 rounded-full bg-white border border-[var(--color-border)] flex items-center justify-center flex-shrink-0 hover:border-[var(--color-primary)] transition-colors relative"
                        aria-label="Messages"
                    >
                        <MessageCircle size={20} strokeWidth={2} />
                        <span className="absolute -top-1 -right-1 w-4 h-4 bg-[var(--color-primary)] rounded-full text-white text-xs flex items-center justify-center">
                            3
                        </span>
                    </button>
                </div>

                {/* Filter Pills */}
                <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${activeFilter === filter
                                ? 'bg-[var(--color-primary)] text-white'
                                : 'bg-white text-[var(--color-text-secondary)] border border-[var(--color-border)] hover:border-[var(--color-primary)]'
                                }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
            </header>

            {/* Posts Feed */}
            <main className="px-4">
                {posts.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-[var(--color-text-secondary)]">
                            No posts in this category yet
                        </p>
                    </div>
                ) : (
                    posts.map((post) => (
                        <PostCard key={post.id} post={post} />
                    ))
                )}
            </main>

            <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
        </PageContainer>
    );
}

export default Home;
