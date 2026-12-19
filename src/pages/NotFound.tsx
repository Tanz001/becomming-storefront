import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useBrand } from '../store/useTenant';

export const NotFound: React.FC = () => {
  const brandName = useBrand()?.brandName || 'this storefront';
  return (
    <div className="min-h-[75vh] bg-[var(--brand-surface)] pt-32 pb-24 px-5 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md text-center"
      >
        <p className="eyebrow">404</p>
        <h1 className="font-display text-4xl mt-3">This page is not on {brandName}</h1>
        <p className="mt-3 text-sm text-[var(--brand-muted)]">
          The link may be outdated, or the program is not assigned to this shop.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link to="/" className="btn-primary-gold px-6 py-3 text-sm">
            Home
          </Link>
          <Link
            to="/programs"
            className="inline-flex items-center px-6 py-3 text-sm rounded-full border border-[var(--brand-border)]"
          >
            Programs
          </Link>
        </div>
      </motion.div>
    </div>
  );
};
