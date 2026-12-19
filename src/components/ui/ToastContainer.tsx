import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Sparkles, X } from 'lucide-react';
import { useStore } from '../../store/useStore';

export const ToastContainer: React.FC = () => {
  const toasts = useStore((s) => s.toasts);
  const removeToast = useStore((s) => s.removeToast);

  return (
    <div
      aria-live="polite"
      className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 pointer-events-none max-w-sm w-[calc(100vw-3rem)] sm:w-auto"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex items-start gap-3 rounded-2xl bg-[var(--brand-ink)] text-[var(--brand-surface)] px-4 py-3.5 shadow-2xl border border-[var(--brand-accent)]/30"
          >
            <span className="mt-0.5 shrink-0">
              {toast.variant === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-[#3DDC97]" />
              ) : toast.variant === 'danger' ? (
                <AlertCircle className="w-4 h-4 text-[#FF5C6C]" />
              ) : (
                <Sparkles className="w-4 h-4 text-[var(--brand-accent)]" />
              )}
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium leading-snug">{toast.title}</p>
              {toast.description && (
                <p className="text-xs text-[var(--brand-surface)]/70 mt-0.5 leading-relaxed">
                  {toast.description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-[var(--brand-surface)]/50 hover:text-[var(--brand-surface)] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
