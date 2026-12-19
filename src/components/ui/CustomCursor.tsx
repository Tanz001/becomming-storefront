import React, { useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export const CustomCursor: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!canHover || prefersReduced) {
      setEnabled(false);
      return;
    }
    setEnabled(true);

    let rafId = 0;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    const lerp = () => {
      currentX += (targetX - currentX) * 0.2;
      currentY += (targetY - currentY) * 0.2;
      setPos({ x: currentX, y: currentY });
      rafId = requestAnimationFrame(lerp);
    };

    const handleMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, input, select, textarea, [data-cursor="interactive"], [role="button"]'
      );
      setActive(Boolean(interactive));
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafId = requestAnimationFrame(lerp);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      cancelAnimationFrame(rafId);
    };
  }, [prefersReduced]);

  if (!enabled) return null;

  const size = active ? 56 : 28;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 pointer-events-none z-[9995] rounded-full transition-[width,height,background-color,border-color,opacity] duration-200 ease-out"
      style={{
        width: size,
        height: size,
        opacity: visible ? 1 : 0,
        transform: `translate3d(${pos.x - size / 2}px, ${pos.y - size / 2}px, 0)`,
        border: active ? '1.5px solid rgba(212, 162, 76, 0.95)' : '1px solid rgba(212, 162, 76, 0.65)',
        backgroundColor: active ? 'rgba(212, 162, 76, 0.12)' : 'transparent',
        willChange: 'transform',
      }}
    />
  );
};
