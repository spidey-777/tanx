import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import BottomNav from './components/layout/BottomNav';
import TopNavBar from './components/layout/TopNavBar';
import Home from './pages/Home';
import GlowUp from './pages/GlowUp';
import CreatePost from './pages/CreatePost';
import Chats from './pages/Chats';
import ChatRoom from './pages/ChatRoom';
import Notifications from './pages/Notifications';
import PeriodTracker from './pages/PeriodTracker';

function AppContent() {
  const location = useLocation();

  // Hide bottom nav when viewing a specific chat (mobile)
  const shouldHideBottomNav = location.pathname.startsWith('/chats/') || location.pathname.startsWith('/chat/');

  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      <TopNavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/glowup" element={<GlowUp />} />
        <Route path="/create" element={<CreatePost />} />
        <Route path="/chats" element={<Chats />} />
        <Route path="/chats/:chatId" element={<Chats />} />
        <Route path="/chat/:chatId" element={<ChatRoom />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/period-tracker" element={<PeriodTracker />} />
      </Routes>
      {!shouldHideBottomNav && <BottomNav />}
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;

