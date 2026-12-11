/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import Navigation from './components/Navigation';
import MobileNav from './components/MobileNav';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Architecture from './pages/Architecture';
import Dev from './pages/Dev';
import Stylisme from './pages/Stylisme';
import Graphisme from './pages/Graphisme';
import Dashboard from './pages/Dashboard';
import Statistics from './pages/Statistics';
import Pricing from './pages/Pricing';
import Blog from './pages/Blog';
import BlogPostDetail from './pages/BlogPostDetail';
import ThreeBackground from './components/ThreeBackground';
import { ChatBot } from './components/ChatBot';
import BlogBubble from './components/BlogBubble';
import { useSiteSettings } from './hooks/useSiteSettings';
import { AdminAuthProvider } from './context/AdminAuthContext';
import AdminGate from './components/AdminGate';

import './i18n';
import ScrollToTop from './components/ScrollToTop';

const PageWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-[calc(100vh-5rem)] pt-24 md:pt-28 pb-16 px-4 sm:px-6 lg:px-10"
    >
      {children}
    </motion.div>
  );
};

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
        <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
        <Route path="/services" element={<PageWrapper><Services /></PageWrapper>} />
        <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
        <Route path="/architecture" element={<PageWrapper><Architecture /></PageWrapper>} />
        <Route path="/dev" element={<PageWrapper><Dev /></PageWrapper>} />
        <Route path="/stylisme" element={<PageWrapper><Stylisme /></PageWrapper>} />
        <Route path="/graphisme" element={<PageWrapper><Graphisme /></PageWrapper>} />
        <Route
          path="/admin"
          element={
            <PageWrapper>
              <AdminGate>
                <Dashboard />
              </AdminGate>
            </PageWrapper>
          }
        />
        <Route
          path="/dashboard"
          element={
            <PageWrapper>
              <AdminGate>
                <Dashboard />
              </AdminGate>
            </PageWrapper>
          }
        />
        <Route
          path="/statistics"
          element={
            <PageWrapper>
              <AdminGate>
                <Statistics />
              </AdminGate>
            </PageWrapper>
          }
        />
        <Route path="/pricing" element={<PageWrapper><Pricing /></PageWrapper>} />
        <Route path="/blog" element={<PageWrapper><Blog /></PageWrapper>} />
        <Route path="/blog/:id" element={<PageWrapper><BlogPostDetail /></PageWrapper>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
};

export default function App() {
  const settings = useSiteSettings();
  const routerBase = import.meta.env.BASE_URL.replace(/\/+$/, '') || '/';

  useEffect(() => {
    if (settings.siteName) {
      document.title = settings.siteName;
    }
  }, [settings.siteName]);

  return (
    <AdminAuthProvider>
      <Router basename={routerBase}>
        <ScrollToTop />
        {/* Sculpted Architectural Chalk Outer Frame */}
        <div className="min-h-screen bg-[#F4F4F2] md:p-3 selection:bg-[#F97316] selection:text-white">
          {/* Inner Matte Obsidian Stage */}
          <div className="relative min-h-[calc(100vh-1.5rem)] bg-[#0B0B0D] text-[#F4F4F2] md:rounded-[28px] overflow-x-clip border border-black/15 pb-24 md:pb-0">
            <ThreeBackground />
            <Navigation />
            <MobileNav />
            <main className="relative z-10">
              <AnimatedRoutes />
            </main>
            <Footer />
            <BlogBubble />
            <ChatBot />
          </div>
        </div>
      </Router>
    </AdminAuthProvider>
  );
}
