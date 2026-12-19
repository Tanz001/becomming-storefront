import React from 'react';
import { motion } from 'framer-motion';
import { Check, Minus } from 'lucide-react';
import { COMPARISON_ROWS } from '../../data/content';
import { useBrand } from '../../store/useTenant';

export const ComparisonSection: React.FC = () => {
  const brandName = useBrand()?.brandName || 'Our care';
  return (
    <section
      id="comparison"
      className="bg-[var(--brand-surface)] py-[72px] lg:py-[120px]"
    >
      <div className="max-w-[1040px] mx-auto px-5 md:px-8">
        <div data-reveal className="text-center space-y-3 mb-14">
          <p className="eyebrow">The Standard</p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[var(--brand-ink)] leading-[1.08] text-balance">
            {brandName} vs. the rest.
          </h2>
          <p className="text-sm sm:text-base text-[var(--brand-muted)] max-w-xl mx-auto">
            Side-by-side transparency on pricing, provider access, and ongoing care—without the friction of traditional clinics.
          </p>
        </div>

        <div
          data-reveal
          className="rounded-[24px] bg-white border border-[var(--brand-border)] overflow-hidden shadow-[0_14px_44px_rgba(15,15,18,0.04)]"
        >
          <div className="grid grid-cols-12 bg-[var(--brand-ink)] text-[var(--brand-surface)] px-6 py-5 text-xs uppercase tracking-[0.18em]">
            <div className="col-span-6 sm:col-span-5 font-medium text-[var(--brand-surface)]/75">
              Experience
            </div>
            <div className="col-span-3 sm:col-span-4 text-center font-semibold text-[var(--brand-accent-soft)]">
              {brandName}
            </div>
            <div className="col-span-3 text-center font-medium text-[var(--brand-surface)]/60">
              Traditional
            </div>
          </div>

          <div className="divide-y divide-[var(--brand-border)]">
            {COMPARISON_ROWS.map((row, idx) => (
              <div
                key={row.feature}
                className="grid grid-cols-12 items-center px-6 py-6 hover:bg-[var(--brand-surface)]/60 transition-colors"
              >
                <div className="col-span-6 sm:col-span-5 pr-3">
                  <p className="font-display text-lg sm:text-xl text-[var(--brand-ink)]">
                    {row.feature}
                  </p>
                </div>

                <div className="col-span-3 sm:col-span-4 flex flex-col items-center text-center gap-1">
                  <motion.span
                    initial={{ scale: 0.4, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.8 }}
                    transition={{
                      delay: idx * 0.07,
                      duration: 0.4,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="h-8 w-8 rounded-full bg-gold-gradient text-[var(--brand-ink)] flex items-center justify-center shadow-sm"
                  >
                    <Check className="w-4 h-4 stroke-[2.5]" />
                  </motion.span>
                  <span className="hidden sm:block text-xs text-[var(--brand-muted)]">{row.note}</span>
                </div>

                <div className="col-span-3 flex flex-col items-center text-center gap-1">
                  {row.traditional === false ? (
                    <span className="h-8 w-8 rounded-full bg-[var(--brand-surface-2)] text-[var(--brand-muted)] flex items-center justify-center">
                      <Minus className="w-4 h-4" />
                    </span>
                  ) : (
                    <span className="text-xs font-medium text-[var(--brand-muted)] py-1.5">
                      {row.traditional}
                    </span>
                  )}
                  <span className="hidden sm:block text-[11px] text-[var(--brand-muted)]/80">
                    {row.traditionalNote}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
