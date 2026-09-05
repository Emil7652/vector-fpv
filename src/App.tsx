import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

// Pages
import {
  HomePage,
  TeamPage,
  TeamMemberPage,
  FleetPage,
  RacingPage,
  MediaPage,
  NewsPage,
  NewsArticlePage,
  PartnersPage,
  ContactPage,
  AdminLayout,
  AdminLogin,
  AdminDashboard,
  AdminTeamPage,
  AdminFleetPage,
  AdminEventsPage,
  AdminMediaPage,
  AdminNewsPage,
  AdminPartnersPage,
  AdminRoadmapPage,
  AdminSettingsPage,
} from '@/pages';

// Toast
import { ToastContainer, setToastDispatch, generateToastId } from '@/components/ui';
import type { Toast } from '@/components/ui/Toast';

function App() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    setToastDispatch((toast) => {
      setToasts((prev) => [...prev, { ...toast, id: generateToastId() }]);
    });
  }, []);

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <BrowserRouter>
      <AnimatePresence mode="wait">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/team/:id" element={<TeamMemberPage />} />
          <Route path="/fleet" element={<FleetPage />} />
          <Route path="/racing" element={<RacingPage />} />
          <Route path="/media" element={<MediaPage />} />
                    <Route path="/news" element={<NewsPage />} />
          <Route path="/news/:slug" element={<NewsArticlePage />} />
          <Route path="/partners" element={<PartnersPage />} />
          <Route path="/contact" element={<ContactPage />} />

                              {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="team" element={<AdminTeamPage />} />
            <Route path="fleet" element={<AdminFleetPage />} />
            <Route path="events" element={<AdminEventsPage />} />
            <Route path="media" element={<AdminMediaPage />} />
            <Route path="news" element={<AdminNewsPage />} />
            <Route path="partners" element={<AdminPartnersPage />} />
            <Route path="roadmap" element={<AdminRoadmapPage />} />
            <Route path="settings" element={<AdminSettingsPage />} />
          </Route>

          {/* 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AnimatePresence>

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </BrowserRouter>
  );
}

function NotFoundPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <h1 className="font-display font-bold text-6xl text-white mb-4">404</h1>
        <p className="text-muted mb-8">Страница не найдена</p>
        <a href="/" className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-background font-display font-semibold text-sm rounded-md">
          НА ГЛАВНУЮ
        </a>
      </div>
    </div>
  );
}

export default App;
