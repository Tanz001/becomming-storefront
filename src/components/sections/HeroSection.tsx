import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ShieldCheck, Star, Truck } from 'lucide-react';
import { BRAND_IMAGES } from '../../data/catalog';
import { MagneticButton } from '../ui/MagneticButton';
import { useStore } from '../../store/useStore';
import { scrollToTarget } from '../../hooks/useLenis';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  ready: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ ready }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const setQuizOpen = useStore((s) => s.setQuizOpen);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReduced) return;

    const ctx = gsap.context(() => {
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { yPercent: -8, scale: 1.1 },
          {
            yPercent: 12,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [prefersReduced]);

  useEffect(() => {
    if (!ready) return;
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const lines = el.querySelectorAll('.hero-line-inner');
      const fadeEls = el.querySelectorAll('.hero-fade');
      const cards = el.querySelectorAll('.hero-float-card');

      if (prefersReduced) {
        gsap.set(lines, { yPercent: 0 });
        gsap.to([fadeEls, cards], { opacity: 1, y: 0, duration: 0.5, stagger: 0.05 });
        return;
      }

      gsap.fromTo(
        lines,
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 1.1,
          stagger: 0.12,
          ease: 'expo.out',
        }
      );

      gsap.fromTo(
        fadeEls,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          delay: 0.35,
          ease: 'power3.out',
        }
      );

      gsap.fromTo(
        cards,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.14,
          delay: 0.55,
          ease: 'power3.out',
        }
      );
    }, el);

    return () => ctx.revert();
  }, [ready, prefersReduced]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100svh] w-full flex items-center bg-[#0F0F12] text-[#FAF7F0] overflow-hidden pt-24 pb-20"
    >
      {/* Background image with parallax */}
      <img
        ref={bgRef}
        src={BRAND_IMAGES.hero}
        alt="Calm sunlit luxury wellness sanctuary"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-[70%_30%] opacity-90 will-change-transform"
      />

      {/* Measured contrast scrim for crisp editorial legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0F0F12]/92 via-[#0F0F12]/66 to-[#0F0F12]/18"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0F0F12]/70 via-transparent to-[#0F0F12]/35"
      />

      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-5 md:px-8 grid lg:grid-cols-12 gap-10 items-center">
        {/* Left: Editorial Copy */}
        <div className="lg:col-span-8 space-y-8">
          <div className="hero-fade inline-flex items-center gap-3">
            <span className="h-[1px] w-8 bg-[#D4A24C]" aria-hidden="true" />
            <span className="eyebrow text-[#FFD27A]">Private Telehealth &amp; Wellness</span>
          </div>

          <h1
            className="font-display font-medium text-[#FAF7F0] tracking-[-0.02em] leading-[1.02] text-balance"
            style={{ fontSize: 'clamp(46px, 7.6vw, 106px)' }}
          >
            <span className="block overflow-hidden pb-1">
              <span className="hero-line-inner block">Your Journey</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="hero-line-inner block">
                to <em className="italic font-normal text-gold-gradient">Becoming</em>
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="hero-line-inner block">Starts Here.</span>
            </span>
          </h1>

          <p className="hero-fade text-base sm:text-lg text-[#FAF7F0]/80 max-w-xl leading-relaxed font-light">
            Physician-guided wellness programs, delivered discreetly to your door. Personalized to your body, your goals, your pace.
          </p>

          <div className="hero-fade flex flex-wrap items-center gap-4 pt-2">
            <MagneticButton
              variant="gold"
              size="lg"
              onClick={() => scrollToTarget('#programs')}
            >
              Explore Programs
            </MagneticButton>
            <MagneticButton
              variant="outline-light"
              size="lg"
              onClick={() => setQuizOpen(true)}
            >
              Take the 2-minute Quiz
            </MagneticButton>
          </div>
        </div>

        {/* Right: Floating glass cards */}
        <div className="lg:col-span-4 flex flex-row lg:flex-col flex-wrap lg:items-end justify-start gap-4 lg:gap-5 pt-4 lg:pt-0">
          <div className="hero-float-card animate-float-1 rounded-[20px] bg-[#FAF7F0]/12 backdrop-blur-xl border border-[#FAF7F0]/22 px-5 py-4 min-w-[205px] shadow-[0_20px_50px_rgba(0,0,0,0.28)]">
            <div className="flex items-center gap-3">
              <span className="h-9 w-9 rounded-full bg-[#D4A24C]/20 border border-[#D4A24C]/40 flex items-center justify-center text-[#FFD27A]">
                <ShieldCheck className="w-4 h-4" />
              </span>
              <div>
                <p className="text-sm font-medium text-[#FAF7F0] leading-tight">
                  Licensed US Providers
                </p>
                <p className="text-xs text-[#FAF7F0]/65 mt-0.5">All 50 states &amp; DC</p>
              </div>
            </div>
          </div>

          <div className="hero-float-card animate-float-2 lg:mr-10 rounded-[20px] bg-[#FAF7F0]/12 backdrop-blur-xl border border-[#FAF7F0]/22 px-5 py-4 min-w-[205px] shadow-[0_20px_50px_rgba(0,0,0,0.28)]">
            <div className="flex items-center gap-3">
              <span className="h-9 w-9 rounded-full bg-[#D4A24C]/20 border border-[#D4A24C]/40 flex items-center justify-center text-[#FFD27A]">
                <Truck className="w-4 h-4" />
              </span>
              <div>
                <p className="text-sm font-medium text-[#FAF7F0] leading-tight">
                  Free Shipping
                </p>
                <p className="text-xs text-[#FAF7F0]/65 mt-0.5">Discreet cold-safe box</p>
              </div>
            </div>
          </div>

          <div className="hero-float-card animate-float-3 rounded-[20px] bg-[#FAF7F0]/12 backdrop-blur-xl border border-[#FAF7F0]/22 px-5 py-4 min-w-[205px] shadow-[0_20px_50px_rgba(0,0,0,0.28)]">
            <div className="flex items-center gap-3">
              <span className="h-9 w-9 rounded-full bg-[#D4A24C]/20 border border-[#D4A24C]/40 flex items-center justify-center text-[#FFD27A]">
                <Star className="w-4 h-4 fill-[#FFD27A]" />
              </span>
              <div>
                <p className="text-sm font-medium text-[#FAF7F0] leading-tight tabular-nums">
                  4.9 rating
                </p>
                <p className="text-xs text-[#FAF7F0]/65 mt-0.5">From 50,000+ patients</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        onClick={() => scrollToTarget('#categories')}
        aria-label="Scroll to programs"
        className="hero-fade hidden md:flex flex-col items-center gap-2 absolute bottom-8 left-1/2 -translate-x-1/2 text-[#FAF7F0]/70 hover:text-[#FFD27A] transition-colors cursor-pointer"
      >
        <span className="text-[10px] uppercase tracking-[0.26em]">Scroll</span>
        <ArrowDown className="w-4 h-4 animate-bounce" />
      </button>
    </section>
  );
};
