import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { MagneticButton } from '../ui/MagneticButton';
import { useStore } from '../../store/useStore';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export const FinalCtaSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const setQuizOpen = useStore((s) => s.setQuizOpen);
  const pushToast = useStore((s) => s.pushToast);
  const prefersReduced = useReducedMotion();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      pushToast('Enter a valid email', 'We will send your personalized intake invite.', 'danger');
      return;
    }
    setSubmitted(true);
    pushToast('You are on your way', 'Opening your quick wellness assessment.', 'success');
    window.setTimeout(() => setQuizOpen(true), 550);
  };

  return (
    <section className="relative bg-[#0F0F12] text-[#FAF7F0] py-[96px] lg:py-[140px] overflow-hidden">
      {/* Animated gold flowing wave SVG background */}
      <svg
        viewBox="0 0 1440 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 w-[140%] -left-[20%] h-[340px] opacity-35 pointer-events-none"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="cta-wave-gold" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#B8741A" stopOpacity="0" />
            <stop offset="30%" stopColor="#D4A24C" stopOpacity="0.9" />
            <stop offset="60%" stopColor="#FFD27A" stopOpacity="1" />
            <stop offset="100%" stopColor="#B8741A" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d="M-60 190 C 200 70, 440 280, 720 160 C 1000 40, 1240 250, 1500 130"
          stroke="url(#cta-wave-gold)"
          strokeWidth="2"
          initial={{ pathLength: 0.25, pathOffset: 0 }}
          animate={
            prefersReduced
              ? { pathLength: 1 }
              : { pathOffset: [0, 1], pathLength: [0.65, 0.85, 0.65] }
          }
          transition={
            prefersReduced
              ? { duration: 0.5 }
              : { duration: 14, repeat: Infinity, ease: 'linear' }
          }
        />
        <motion.path
          d="M-60 220 C 240 120, 480 300, 760 185 C 1040 70, 1260 270, 1500 170"
          stroke="url(#cta-wave-gold)"
          strokeWidth="1.2"
          opacity="0.55"
          initial={{ pathLength: 0.5, pathOffset: 0.2 }}
          animate={
            prefersReduced
              ? { pathLength: 1 }
              : { pathOffset: [0.2, 1.2] }
          }
          transition={
            prefersReduced
              ? { duration: 0.5 }
              : { duration: 18, repeat: Infinity, ease: 'linear' }
          }
        />
      </svg>

      <div
        data-reveal
        className="relative z-10 max-w-[820px] mx-auto px-5 md:px-8 text-center space-y-8"
      >
        <p className="eyebrow text-[#FFD27A]">Begin Privately</p>
        <h2
          className="font-display font-medium text-[#FAF7F0] leading-[1.04] tracking-[-0.02em] text-balance"
          style={{ fontSize: 'clamp(42px, 6.2vw, 84px)' }}
        >
          Ready to start <em className="italic font-normal text-gold-gradient">becoming</em>?
        </h2>
        <p className="text-base sm:text-lg text-[#FAF7F0]/75 max-w-xl mx-auto leading-relaxed font-light">
          Enter your email to save your personalized recommendations and receive 10% off your first program with code <span className="text-[#FFD27A] font-medium">BECOME10</span>.
        </p>

        {submitted ? (
          <div className="inline-flex items-center gap-2.5 rounded-full bg-[#3DDC97]/15 border border-[#3DDC97]/40 px-6 py-3.5 text-sm text-[#3DDC97]">
            <CheckCircle2 className="w-4 h-4" />
            Welcome aboard — check your inbox and quiz recommendations.
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="max-w-lg mx-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              aria-label="Email address"
              className="flex-1 h-14 rounded-full bg-[#FAF7F0]/8 border border-[#FAF7F0]/22 px-6 text-sm text-[#FAF7F0] placeholder:text-[#FAF7F0]/45 focus:border-[#D4A24C] focus:outline-none backdrop-blur-md transition-colors"
            />
            <MagneticButton variant="gold" size="lg" type="submit" className="h-14">
              Get Started
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </form>
        )}

        <p className="text-xs text-[#FAF7F0]/45">
          Free consultation included · No commitment · Cancel anytime
        </p>
      </div>
    </section>
  );
};
