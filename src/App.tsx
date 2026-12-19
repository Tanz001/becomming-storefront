/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Home } from './pages/Home';
import { Checkout } from './pages/Checkout';
import { Confirmation } from './pages/Confirmation';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { SearchOverlay } from './components/layout/SearchOverlay';
import { CartDrawer } from './components/cart/CartDrawer';
import { WishlistDrawer } from './components/cart/WishlistDrawer';
import { QuickViewModal } from './components/product/QuickViewModal';
import { QuizModal } from './components/ui/QuizModal';
import { AccountModal } from './components/ui/AccountModal';
import { CustomCursor } from './components/ui/CustomCursor';
import { PageLoader } from './components/ui/PageLoader';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { ToastContainer } from './components/ui/ToastContainer';
import { CookieBanner } from './components/ui/CookieBanner';
import { useLenis } from './hooks/useLenis';

const AppShell: React.FC = () => {
  const location = useLocation();
  const [heroReady, setHeroReady] = useState(false);

  useLenis(true);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="relative min-h-screen bg-[#FAF7F0] text-[#1A1A1F] flex flex-col">
      {/* Subtle editorial film grain */}
      <div className="film-grain" aria-hidden="true" />

      {/* Custom gold cursor ring (desktop only) */}
      <CustomCursor />

      {/* Page loader curtain reveal */}
      <PageLoader onComplete={() => setHeroReady(true)} />

      {/* Scroll progress bar + back to top */}
      <ScrollProgress />

      {/* Sticky navbar */}
      <Navbar />

      {/* Main routes with smooth transitions */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <Routes location={location}>
              <Route path="/" element={<Home ready={heroReady} />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/confirmation" element={<Confirmation />} />
              <Route path="*" element={<Home ready={heroReady} />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />

      {/* Overlays, drawers & modals */}
      <SearchOverlay />
      <CartDrawer />
      <WishlistDrawer />
      <QuickViewModal />
      <QuizModal />
      <AccountModal />
      <CookieBanner />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
