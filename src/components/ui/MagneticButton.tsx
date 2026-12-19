import React, { useRef } from 'react';
import gsap from 'gsap';
import { cn } from '../../utils/format';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'gold' | 'outline-dark' | 'outline-light' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  strength?: number;
  children: React.ReactNode;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  variant = 'gold',
  size = 'md',
  strength = 12,
  className,
  children,
  onMouseMove,
  onMouseLeave,
  ...props
}) => {
  const ref = useRef<HTMLButtonElement>(null);
  const prefersReduced = useReducedMotion();

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!prefersReduced && ref.current && variant === 'gold') {
      const rect = ref.current.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      const x = Math.max(-strength, Math.min(strength, (relX / (rect.width / 2)) * strength));
      const y = Math.max(-strength, Math.min(strength, (relY / (rect.height / 2)) * strength));
      gsap.to(ref.current, { x, y, duration: 0.3, ease: 'power3.out' });
    }
    onMouseMove?.(e);
  };

  const handleLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!prefersReduced && ref.current && variant === 'gold') {
      gsap.to(ref.current, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' });
    }
    onMouseLeave?.(e);
  };

  const sizeClass =
    size === 'sm'
      ? 'px-5 py-2.5 text-xs'
      : size === 'lg'
        ? 'px-8 py-4 text-sm md:text-[15px]'
        : 'px-6 py-3 text-sm';

  const variantClass =
    variant === 'gold'
      ? 'btn-primary-gold'
      : variant === 'outline-dark'
        ? 'btn-secondary-wipe'
        : variant === 'outline-light'
          ? 'btn-secondary-light'
          : 'rounded-full text-[var(--brand-ink)] hover:bg-[var(--brand-ink)]/5 transition-colors';

  return (
    <button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      data-cursor="interactive"
      className={cn(
        'inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
        variantClass,
        sizeClass,
        className
      )}
      {...props}
    >
      <span className="inline-flex items-center justify-center gap-2">{children}</span>
    </button>
  );
};
