import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TESTIMONIALS } from '../../data/content';
import { useBrand, useCatalogProducts } from '../../store/useTenant';

export const TestimonialsSection: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const brandName = useBrand()?.brandName || 'care';
  const products = useCatalogProducts();
  const testimonials = TESTIMONIALS.map((item, index) => ({
    ...item,
    program: products[index % Math.max(products.length, 1)]?.name || item.program,
    duration: item.duration.replace(/Becoming|this clinic/g, brandName),
  }));

  const nudge = (dir: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === 'right' ? 400 : -400, behavior: 'smooth' });
  };

  return (
    <section
      id="results"
      className="bg-[var(--brand-primary)] text-[var(--brand-surface)] py-[72px] lg:py-[120px] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-8">
        <div
          data-reveal
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div className="space-y-3">
            <p className="eyebrow text-[var(--brand-accent-soft)]">Results &amp; Stories</p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[var(--brand-surface)] leading-[1.08] text-balance">
              Voices from our members.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => nudge('left')}
              aria-label="Previous testimonials"
              className="h-12 w-12 rounded-full border border-[var(--brand-surface)]/20 text-[var(--brand-surface)] flex items-center justify-center hover:border-[var(--brand-accent)] hover:text-[var(--brand-accent-soft)] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => nudge('right')}
              aria-label="Next testimonials"
              className="h-12 w-12 rounded-full border border-[var(--brand-surface)]/20 text-[var(--brand-surface)] flex items-center justify-center hover:border-[var(--brand-accent)] hover:text-[var(--brand-accent-soft)] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Draggable Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory cursor-grab active:cursor-grabbing"
          style={{ scrollbarWidth: 'none' }}
        >
          {testimonials.map((item) => (

            <motion.article
              key={item.id}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="snap-start shrink-0 w-[86vw] sm:w-[390px] lg:w-[410px] rounded-[24px] bg-[var(--brand-primary)] border border-[var(--brand-surface)]/10 hover:border-[var(--brand-accent)]/40 transition-colors p-8 flex flex-col justify-between min-h-[320px]"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="flex items-center gap-1" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[var(--brand-accent)] text-[var(--brand-accent)]" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-[#3DDC97]">
                    <BadgeCheck className="w-3.5 h-3.5" />
                    Verified
                  </span>
                </div>

                <blockquote className="font-display text-xl text-[var(--brand-surface)] leading-relaxed font-normal">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-8 pt-5 border-t border-[var(--brand-surface)]/10 flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[var(--brand-surface)]">{item.name}</p>
                  <p className="text-xs text-[var(--brand-surface)]/55 mt-0.5">{item.location}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-[var(--brand-accent-soft)] font-medium">{item.program}</p>
                  <p className="text-[11px] text-[var(--brand-surface)]/45 mt-0.5">
                    {item.duration}

                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Compliance disclaimer */}
        <p className="mt-10 text-xs text-[var(--brand-surface)]/45 leading-relaxed max-w-3xl">
          Individual member experiences shown above reflect personal stories and are not representative of every outcome. Results vary based on individual health factors, adherence, dosing, and lifestyle habits. No specific medical outcomes are guaranteed.
        </p>
      </div>
    </section>
  );
};
