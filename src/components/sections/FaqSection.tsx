import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { FAQS } from '../../data/content';
import { cn } from '../../utils/format';
import { useBrand } from '../../store/useTenant';

export const FaqSection: React.FC = () => {
  const brandName = useBrand()?.brandName || 'our clinic';
  const faqs = FAQS.map((faq) => ({
    ...faq,
    question: faq.question.replace(/Becoming|this clinic/gi, brandName),
    answer: faq.answer.replace(/Becoming|this clinic/gi, brandName),
  }));
  const [openId, setOpenId] = useState<string | null>(faqs[0].id);

  return (
    <section
      id="faq"
      className="bg-[var(--brand-surface-2)] py-[72px] lg:py-[120px] border-t border-[var(--brand-border)]"
    >
      <div className="max-w-[920px] mx-auto px-5 md:px-8">
        <div data-reveal className="text-center space-y-3 mb-14">
          <p className="eyebrow">Frequently Asked</p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[var(--brand-ink)] leading-[1.08]">
            Clarity before you begin.
          </h2>
          <p className="text-sm sm:text-base text-[var(--brand-muted)] max-w-lg mx-auto">
            Thoughtful answers on prescriptions, discreet delivery, pricing, and ongoing physician care.
          </p>
        </div>

        <div data-reveal className="divide-y divide-[var(--brand-border)] border-y border-[var(--brand-border)]">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="w-full py-6 flex items-center justify-between gap-6 text-left group cursor-pointer"
                >
                  <span className="font-display text-xl sm:text-2xl text-[var(--brand-ink)] group-hover:text-[var(--brand-accent-deep)] transition-colors">
                    {faq.question}
                  </span>
                  <span
                    className={cn(
                      'h-9 w-9 rounded-full border border-[var(--brand-border)] bg-[var(--brand-surface)] flex items-center justify-center shrink-0 transition-all duration-300',
                      isOpen
                        ? 'rotate-45 border-[var(--brand-accent)] bg-[var(--brand-accent)] text-[var(--brand-ink)]'
                        : 'text-[var(--brand-ink)] group-hover:border-[var(--brand-accent)]'
                    )}
                  >
                    <Plus className="w-4 h-4" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-12 text-sm sm:text-[15px] text-[var(--brand-muted)] leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
