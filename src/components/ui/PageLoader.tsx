import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { BrandLogo } from './BrandLogo';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useBrand } from '../../store/useTenant';

interface PageLoaderProps {
  onComplete: () => void;
}

export const PageLoader: React.FC<PageLoaderProps> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);
  const prefersReduced = useReducedMotion();
  const tagline = useBrand()?.tagline || 'Starts Here.';

  useEffect(() => {
    if (prefersReduced) {
      setHidden(true);
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const strokes = containerRef.current?.querySelectorAll<SVGPathElement>('.logo-stroke');
      strokes?.forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      });

      const tl = gsap.timeline({
        onComplete: () => {
          setHidden(true);
          onComplete();
        },
      });

      if (strokes && strokes.length) {
        tl.to(strokes, {
          strokeDashoffset: 0,
          duration: 0.95,
          stagger: 0.08,
          ease: 'power3.out',
        });
      }

      tl.fromTo(
        logoWrapRef.current,
        { opacity: 0.85, y: 12 },
        { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' },
        0.15
      )
        .to(logoWrapRef.current, {
          opacity: 0,
          y: -16,
          duration: 0.35,
          ease: 'power2.in',
        })
        .to(
          containerRef.current,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 0.95,
            ease: 'expo.inOut',
          },
          '-=0.1'
        );
    }, containerRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (hidden) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-[9999] bg-[var(--brand-primary)] flex flex-col items-center justify-center gap-4"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
    >
      <div ref={logoWrapRef} className="flex flex-col items-center gap-3">
        <BrandLogo variant="dark" animate />
        <span className="text-[11px] uppercase tracking-[0.28em] text-[var(--brand-accent)]/85">
          {tagline}
        </span>
      </div>
    </div>
  );
};
