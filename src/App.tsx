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
import { ProductDetail } from './pages/ProductDetail';
import { Unavailable } from './pages/Unavailable';
import { Programs } from './pages/Programs';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Legal } from './pages/Legal';
import { NotFound } from './pages/NotFound';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { SearchOverlay } from './components/layout/SearchOverlay';
import { CartDrawer } from './components/cart/CartDrawer';
import { WishlistDrawer } from './components/cart/WishlistDrawer';
import { QuickViewModal } from './components/product/QuickViewModal';
import { AccountModal } from './components/ui/AccountModal';
import { CustomCursor } from './components/ui/CustomCursor';
import { PageLoader } from './components/ui/PageLoader';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { ToastContainer } from './components/ui/ToastContainer';
import { CookieBanner } from './components/ui/CookieBanner';
import { useLenis } from './hooks/useLenis';
import { useTenant } from './store/useTenant';
import { consumePatientHandoff } from './api/patientAuth';

const AppShell: React.FC = () => {
  const location = useLocation();
  const [heroReady, setHeroReady] = useState(false);
  const status = useTenant((s) => s.status);
  const error = useTenant((s) => s.error);
  const load = useTenant((s) => s.load);

  useLenis(status === 'ready');

  useEffect(() => {
    consumePatientHandoff();
    void load();
  }, [load, location.search, location.hash]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  if (status === 'idle' || status === 'loading') {
    return (
      <div className="min-h-screen bg-[var(--brand-primary)] text-[var(--brand-surface)] flex items-center justify-center">
        <p className="text-sm tracking-[0.18em] uppercase text-[var(--brand-accent)]">Loading storefront</p>
      </div>
    );
  }

  if (status === 'error') {
    return <Unavailable message={error} />;
  }

  return (
    <div className="relative min-h-screen bg-[var(--brand-surface)] text-[var(--brand-ink)] flex flex-col">
      <div className="film-grain" aria-hidden="true" />
      <CustomCursor />
      <PageLoader onComplete={() => setHeroReady(true)} />
      <ScrollProgress />
      <Navbar />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            <Routes location={location}>
              <Route path="/" element={<Home ready={heroReady} />} />
              <Route path="/programs" element={<Programs />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/legal/:slug" element={<Legal />} />
              <Route path="/p/:slug" element={<ProductDetail />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/confirmation" element={<Confirmation />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />

      <SearchOverlay />
      <CartDrawer />
      <WishlistDrawer />
      <QuickViewModal />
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
