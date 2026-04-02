import { useState, useEffect, lazy, Suspense } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import LoadingScreen from './components/layout/LoadingScreen';
import DonationModal from './components/donation/DonationModal';
import FloatingDonateBtn from './components/donation/FloatingDonateBtn';
import { ThemeProvider } from './context/ThemeContext';
import { useAnalytics } from './hooks/useAnalytics';
import useWebSocket from './hooks/useWebSocket';

// Lazy load pages for code splitting
const HomePage = lazy(() => import('./pages/HomePage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const PostPage = lazy(() => import('./pages/PostPage'));
const DownloadsPage = lazy(() => import('./pages/DownloadsPage'));
const DownloadDetailPage = lazy(() => import('./pages/DownloadDetailPage'));
const SearchPage = lazy(() => import('./pages/SearchPage'));
const NotFound = lazy(() => import('./pages/NotFound'));

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-dark-700 border-t-primary-500 rounded-full animate-spin" />
    </div>
  );
}

function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
}

function Analytics() {
  const location = useLocation();
  const { track } = useAnalytics();

  useEffect(() => {
    track(location.pathname);
  }, [location.pathname, track]);

  return null;
}

function AppContent() {
  const [donateOpen, setDonateOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const location = useLocation();

  // Setup WebSocket listeners for real-time updates
  useWebSocket({
    'post:created': () => setRefreshKey(k => k + 1),
    'post:updated': () => setRefreshKey(k => k + 1),
    'post:deleted': () => setRefreshKey(k => k + 1),
    'menu:created': () => setRefreshKey(k => k + 1),
    'menu:updated': () => setRefreshKey(k => k + 1),
    'menu:deleted': () => setRefreshKey(k => k + 1),
    'download:created': () => setRefreshKey(k => k + 1),
    'download:updated': () => setRefreshKey(k => k + 1),
    'download:deleted': () => setRefreshKey(k => k + 1)
    ,
    'settings:updated': (payload) => { setRefreshKey(k => k + 1); toast.success('Site settings updated'); },
    'payments:updated': (payload) => { setRefreshKey(k => k + 1); toast.success('Payment settings updated'); }
  });

  return (
    <>
      <Toaster 
        position="top-right"
        toastOptions={{
          style: { background: '#1e293b', color: '#f8fafc', border: '1px solid #334155' }
        }}
      />
      <Analytics />
      <Navbar onDonateClick={() => setDonateOpen(true)} key={`navbar-${refreshKey}`} />

      <main className="min-h-screen">
        <AnimatePresence mode="wait">
          <Suspense fallback={<PageLoader />}>
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={
                <PageTransition>
                  <HomePage onDonateClick={() => setDonateOpen(true)} key={`home-${refreshKey}`} />
                </PageTransition>
              } />
              <Route path="/blog" element={
                <PageTransition><BlogPage key={`blog-${refreshKey}`} /></PageTransition>
              } />
              <Route path="/post/:slug" element={
                <PageTransition>
                  <PostPage onDonateClick={() => setDonateOpen(true)} key={`post-${refreshKey}`} />
                </PageTransition>
              } />
              <Route path="/downloads" element={
                <PageTransition><DownloadsPage key={`downloads-${refreshKey}`} /></PageTransition>
              } />
              <Route path="/download/:slug" element={
                <PageTransition><DownloadDetailPage key={`download-${refreshKey}`} /></PageTransition>
              } />
              <Route path="/search" element={
                <PageTransition><SearchPage key={`search-${refreshKey}`} /></PageTransition>
              } />
              <Route path="*" element={
                <PageTransition><NotFound /></PageTransition>
              } />
            </Routes>
          </Suspense>
        </AnimatePresence>
      </main>

      <Footer onDonateClick={() => setDonateOpen(true)} key={`footer-${refreshKey}`} />
      <FloatingDonateBtn onClick={() => setDonateOpen(true)} />
      <DonationModal isOpen={donateOpen} onClose={() => setDonateOpen(false)} />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <LoadingScreen />
        <AppContent />
      </BrowserRouter>
    </ThemeProvider>
  );
}
