import React from 'react';
import { motion } from 'framer-motion';
import { Check, Minus } from 'lucide-react';
import { COMPARISON_ROWS } from '../../data/content';

export const ComparisonSection: React.FC = () => {
  return (
    <section
      id="comparison"
      className="bg-[#FAF7F0] py-[72px] lg:py-[120px]"
    >
      <div className="max-w-[1040px] mx-auto px-5 md:px-8">
        <div data-reveal className="text-center space-y-3 mb-14">
          <p className="eyebrow">The Standard</p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#1A1A1F] leading-[1.08] text-balance">
            Becoming vs. the rest.
          </h2>
          <p className="text-sm sm:text-base text-[#6B6872] max-w-xl mx-auto">
            Side-by-side transparency on pricing, provider access, and ongoing care—without the friction of traditional clinics.
          </p>
        </div>

        <div
          data-reveal
          className="rounded-[24px] bg-white border border-[#E6DFCF] overflow-hidden shadow-[0_14px_44px_rgba(15,15,18,0.04)]"
        >
          <div className="grid grid-cols-12 bg-[#1A1A1F] text-[#FAF7F0] px-6 py-5 text-xs uppercase tracking-[0.18em]">
            <div className="col-span-6 sm:col-span-5 font-medium text-[#FAF7F0]/75">
              Experience
            </div>
            <div className="col-span-3 sm:col-span-4 text-center font-semibold text-[#FFD27A]">
              Becoming
            </div>
            <div className="col-span-3 text-center font-medium text-[#FAF7F0]/60">
              Traditional
            </div>
          </div>

          <div className="divide-y divide-[#E6DFCF]">
            {COMPARISON_ROWS.map((row, idx) => (
              <div
                key={row.feature}
                className="grid grid-cols-12 items-center px-6 py-6 hover:bg-[#FAF7F0]/60 transition-colors"
              >
                <div className="col-span-6 sm:col-span-5 pr-3">
                  <p className="font-display text-lg sm:text-xl text-[#1A1A1F]">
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
                    className="h-8 w-8 rounded-full bg-gold-gradient text-[#1A1A1F] flex items-center justify-center shadow-sm"
                  >
                    <Check className="w-4 h-4 stroke-[2.5]" />
                  </motion.span>
                  <span className="hidden sm:block text-xs text-[#6B6872]">{row.note}</span>
                </div>

                <div className="col-span-3 flex flex-col items-center text-center gap-1">
                  {row.traditional === false ? (
                    <span className="h-8 w-8 rounded-full bg-[#F3EEE2] text-[#6B6872] flex items-center justify-center">
                      <Minus className="w-4 h-4" />
                    </span>
                  ) : (
                    <span className="text-xs font-medium text-[#6B6872] py-1.5">
                      {row.traditional}
                    </span>
                  )}
                  <span className="hidden sm:block text-[11px] text-[#6B6872]/80">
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
