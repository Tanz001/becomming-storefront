import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useStore } from '../../store/useStore';

export const CookieBanner: React.FC = () => {
  const cookieDismissed = useStore((s) => s.cookieDismissed);
  const dismissCookie = useStore((s) => s.dismissCookie);

  return (
    <AnimatePresence>
      {!cookieDismissed && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: 1.4 }}
          className="fixed bottom-4 left-4 right-4 sm:right-auto sm:left-20 sm:max-w-md z-30 rounded-2xl bg-[var(--brand-surface)]/95 backdrop-blur-md border border-[var(--brand-border)] px-5 py-3.5 shadow-[0_12px_36px_rgba(15,15,18,0.08)] flex items-center gap-4"
        >
          <p className="text-xs text-[var(--brand-muted)] leading-relaxed">
            We use essential cookies to remember your bag and personalize your wellness journey.
          </p>
          <button
            type="button"
            onClick={dismissCookie}
            className="text-xs font-semibold text-[var(--brand-ink)] border-b border-[var(--brand-accent)] pb-0.5 hover:text-[var(--brand-accent-deep)] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Accept
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
