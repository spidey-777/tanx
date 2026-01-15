import { useState } from 'react';

function PostComposer({ onSubmit, buttonText = 'Post' }) {
    const [content, setContent] = useState('');
    const [category, setCategory] = useState('General');
    const [isAnonymous, setIsAnonymous] = useState(false);
    const [image, setImage] = useState(null);

    const categories = ['General', 'Mental Health', 'Relationships', 'Glow Up', 'Health', 'Career', 'Wellness'];

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!content.trim()) {
            alert('Please write something before posting');
            return;
        }

        onSubmit({
            content: content.trim(),
            category,
            isAnonymous,
            image
        });

        // Reset form
        setContent('');
        setCategory('General');
        setIsAnonymous(false);
        setImage(null);
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImage(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const removeImage = () => {
        setImage(null);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            {/* Textarea */}
            <div>
                <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Share what's on your mind..."
                    className="w-full min-h-48 p-4 rounded-xl border-2 border-[var(--color-border)] focus:border-[var(--color-primary)] focus:outline-none resize-none text-[var(--color-text-primary)] bg-white"
                    maxLength={5000}
                />
                <div className="text-right text-xs text-[var(--color-text-secondary)] mt-1">
                    {content.length}/5000
                </div>
            </div>

            {/* Image Preview */}
            {image && (
                <div className="relative">
                    <img
                        src={image}
                        alt="Upload preview"
                        className="w-full max-h-64 object-cover rounded-xl"
                    />
                    <button
                        type="button"
                        onClick={removeImage}
                        className="absolute top-2 right-2 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100"
                        aria-label="Remove image"
                    >
                        ✕
                    </button>
                </div>
            )}

            {/* Image Upload */}
            <div>
                <label className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg cursor-pointer hover:bg-gray-200 transition-colors">
                    <span>📷</span>
                    <span className="text-sm font-medium text-[var(--color-text-primary)]">
                        {image ? 'Change Image' : 'Add Image'}
                    </span>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                    />
                </label>
            </div>

            {/* Category Selector */}
            <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                    Category
                </label>
                <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            type="button"
                            onClick={() => setCategory(cat)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${category === cat
                                    ? 'bg-[var(--color-primary)] text-white'
                                    : 'bg-gray-100 text-[var(--color-text-secondary)] hover:bg-gray-200'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Anonymous Toggle */}
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-2">
                    <span>🎭</span>
                    <div>
                        <p className="font-medium text-[var(--color-text-primary)]">Post Anonymously</p>
                        <p className="text-xs text-[var(--color-text-secondary)]">Your identity will be hidden</p>
                    </div>
                </div>
                <button
                    type="button"
                    onClick={() => setIsAnonymous(!isAnonymous)}
                    className={`relative w-12 h-6 rounded-full transition-colors ${isAnonymous ? 'bg-[var(--color-primary)]' : 'bg-gray-300'
                        }`}
                    aria-label="Toggle anonymous posting"
                >
                    <span
                        className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${isAnonymous ? 'translate-x-6' : 'translate-x-0'
                            }`}
                    />
                </button>
            </div>

            {/* Submit Button */}
            <button
                type="submit"
                className="w-full py-3 bg-[var(--color-primary)] text-white font-semibold rounded-xl hover:opacity-90 transition-opacity sticky bottom-20 shadow-lg"
            >
                {buttonText}
            </button>
        </form>
    );
}

export default PostComposer;
