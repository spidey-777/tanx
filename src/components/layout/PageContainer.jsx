import DesktopSidebar from './DesktopSidebar';
import RightSidebar from './RightSidebar';

function PageContainer({ children, className = '', showSidebars = true }) {
    return (
        <div className={`min-h-screen md:pt-16 ${className}`}>
            {/* Desktop: 3-column grid, Tablet: 2-column, Mobile: 1-column */}
            <div className={`${showSidebars ? 'lg:grid lg:grid-cols-[260px_1fr_380px] lg:gap-6 lg:max-w-screen-xl lg:mx-auto lg:px-4' : ''} ${showSidebars ? 'md:grid md:grid-cols-[1fr_320px] md:gap-4 md:max-w-screen-lg md:mx-auto md:px-4' : ''}`}>
                {/* Left Sidebar - Desktop only */}
                {showSidebars && <DesktopSidebar />}

                {/* Main Content */}
                <main className={`pb-20 md:pb-6 ${showSidebars ? '' : 'w-full'}`}>
                    {children}
                </main>

                {/* Right Sidebar - Tablet and Desktop */}
                {showSidebars && <RightSidebar />}
            </div>
        </div>
    );
}

export default PageContainer;
