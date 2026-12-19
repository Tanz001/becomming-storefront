import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { scrollToTarget } from '../../hooks/useLenis';

export const ScrollProgress: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(ratio);
      setShowTop(scrollTop > 700);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2.5px] z-[60] pointer-events-none bg-transparent"
      >
        <div
          className="h-full origin-left bg-gold-gradient"
          style={{ transform: `scaleX(${progress})`, willChange: 'transform' }}
        />
      </div>

      {showTop && (
        <button
          type="button"
          onClick={() => scrollToTarget(0)}
          aria-label="Back to top"
          className="fixed bottom-6 left-6 z-40 h-11 w-11 rounded-full bg-[var(--brand-surface)]/90 backdrop-blur-md border border-[var(--brand-border)] text-[var(--brand-ink)] flex items-center justify-center shadow-lg hover:border-[var(--brand-accent)] hover:text-[var(--brand-accent-deep)] transition-all cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </>
  );
};
