import { useNavigate } from 'react-router-dom';
import PageContainer from '../components/layout/PageContainer';
import PostComposer from '../components/community/PostComposer';
import usePosts from '../hooks/usePosts';

function CreatePost() {
    const navigate = useNavigate();
    const { addPost } = usePosts();

    const handleSubmit = (postData) => {
        addPost(postData);
        navigate('/');
    };

    return (
        <PageContainer className="bg-white">
            {/* Header */}
            <header className="sticky top-0 bg-white border-b border-[var(--color-border)] z-10 px-4 py-4">
                <div className="flex items-center justify-between">
                    <button
                        onClick={() => navigate(-1)}
                        className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                        aria-label="Go back"
                    >
                        ← Back
                    </button>
                    <h1 className="text-xl font-semibold text-[var(--color-text-primary)]">
                        Create Post
                    </h1>
                    <div className="w-16"></div> {/* Spacer for centering */}
                </div>
            </header>

            {/* Post Composer */}
            <main className="px-4 py-6">
                <div className="max-w-2xl mx-auto">
                    <p className="text-[var(--color-text-secondary)] mb-6 text-sm">
                        Share your thoughts, experiences, or questions in a safe and supportive space. 💕
                    </p>

                    <PostComposer onSubmit={handleSubmit} buttonText="Share with Community" />
                </div>
            </main>
        </PageContainer>
    );
}

export default CreatePost;
