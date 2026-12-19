import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ClipboardCheck, MessageCircleHeart, PackageCheck, Stethoscope } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../../data/content';
import { BRAND_IMAGES } from '../../data/catalog';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const STEP_ICONS = [ClipboardCheck, Stethoscope, PackageCheck, MessageCircleHeart];

export const HowItWorksSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 96);

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 0.7,
          start: 'top top',
          end: () => `+=${getDistance() + 400}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [prefersReduced]);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="relative bg-[var(--brand-surface)] py-[72px] lg:py-0 lg:min-h-screen flex flex-col justify-center overflow-hidden border-t border-[var(--brand-border)]"
    >
      <div className="max-w-[1280px] w-full mx-auto px-5 md:px-8 lg:pt-20 mb-10 lg:mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="eyebrow">How It Works</p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[var(--brand-ink)] leading-[1.08]">
              Care that moves at your pace.
            </h2>
          </div>
          <p className="text-sm text-[var(--brand-muted)] max-w-sm leading-relaxed">
            Four calm, deliberate steps from private intake to ongoing physician-guided support.
          </p>
        </div>

        {/* Gold progress bar */}
        <div className="relative h-[2px] w-full bg-[var(--brand-border)] mt-8 rounded-full overflow-hidden">
          <div
            ref={progressRef}
            className="absolute inset-y-0 left-0 w-full origin-left bg-gold-gradient"
            style={{ transform: 'scaleX(0.25)' }}
          />
        </div>
      </div>

      {/* Horizontal track */}
      <div
        ref={trackRef}
        className="flex flex-col lg:flex-row gap-6 lg:gap-8 px-5 md:px-8 lg:pl-[max(2rem,calc((100vw-1280px)/2+2rem))] lg:pr-24 lg:pb-16"
      >
        {HOW_IT_WORKS_STEPS.map((step, index) => {
          const Icon = STEP_ICONS[index];
          return (
            <div
              key={step.number}
              className="lg:w-[440px] xl:w-[480px] shrink-0 rounded-[24px] bg-white border border-[var(--brand-border)] p-7 sm:p-9 flex flex-col justify-between min-h-[380px] lg:min-h-[420px] shadow-[0_12px_40px_rgba(15,15,18,0.04)]"
            >
              <div>
                <div className="flex items-start justify-between mb-6">
                  <span className="font-display text-6xl sm:text-7xl text-gold-gradient leading-none tabular-nums">
                    {step.number}
                  </span>
                  <span className="h-12 w-12 rounded-2xl bg-[var(--brand-surface-2)] border border-[var(--brand-border)] flex items-center justify-center text-[var(--brand-accent-deep)]">
                    <Icon className="w-5 h-5" />
                  </span>
                </div>

                <p className="eyebrow mb-2">{step.highlight}</p>
                <h3 className="font-display text-3xl text-[var(--brand-ink)] leading-tight">
                  {step.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-[var(--brand-muted)] mt-4 leading-relaxed">
                  {step.description}
                </p>
              </div>

              {index === 2 ? (
                <div className="mt-6 rounded-[18px] overflow-hidden border border-[var(--brand-border)] aspect-[16/9]">
                  <img
                    src={BRAND_IMAGES.ritualBox}
                    alt="Luxury discreet packaging box"

                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="mt-8 pt-5 border-t border-[var(--brand-border)] flex items-center justify-between text-xs text-[var(--brand-muted)]">
                  <span>{step.detail}</span>
                  <span className="text-[var(--brand-accent)] font-semibold tabular-nums">
                    {index + 1} / 4
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
