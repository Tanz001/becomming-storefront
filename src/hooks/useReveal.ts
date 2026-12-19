import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from './useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function useReveal(scopeRef: React.RefObject<HTMLElement | null>, deps: unknown[] = []): void {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray<HTMLElement>('[data-reveal]');
      elements.forEach((el) => {
        const delay = parseFloat(el.dataset.revealDelay || '0');
        if (prefersReduced) {
          gsap.fromTo(
            el,
            { opacity: 0 },
            {
              opacity: 1,
              duration: 0.5,
              delay,
              scrollTrigger: {
                trigger: el,
                start: 'top 90%',
                once: true,
              },
            }
          );
        } else {
          gsap.fromTo(
            el,
            { y: 48, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              delay,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                once: true,
              },
            }
          );
        }
      });

      const grids = gsap.utils.toArray<HTMLElement>('[data-reveal-grid]');
      grids.forEach((grid) => {
        const children = Array.from(grid.children) as HTMLElement[];
        if (!children.length) return;
        if (prefersReduced) {
          gsap.fromTo(
            children,
            { opacity: 0 },
            {
              opacity: 1,
              duration: 0.5,
              stagger: 0.06,
              scrollTrigger: {
                trigger: grid,
                start: 'top 88%',
                once: true,
              },
            }
          );
        } else {
          gsap.fromTo(
            children,
            { y: 44, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              stagger: 0.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: grid,
                start: 'top 85%',
                once: true,
              },
            }
          );
        }
      });
    }, scope);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReduced, ...deps]);
}
