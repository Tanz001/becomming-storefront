import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { FAQS } from '../../data/content';
import { cn } from '../../utils/format';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  return (
    <section
      id="faq"
      className="bg-[#F3EEE2] py-[72px] lg:py-[120px] border-t border-[#E6DFCF]"
    >
      <div className="max-w-[920px] mx-auto px-5 md:px-8">
        <div data-reveal className="text-center space-y-3 mb-14">
          <p className="eyebrow">Frequently Asked</p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#1A1A1F] leading-[1.08]">
            Clarity before you begin.
          </h2>
          <p className="text-sm sm:text-base text-[#6B6872] max-w-lg mx-auto">
            Thoughtful answers on prescriptions, discreet delivery, pricing, and ongoing physician care.
          </p>
        </div>

        <div data-reveal className="divide-y divide-[#E6DFCF] border-y border-[#E6DFCF]">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="w-full py-6 flex items-center justify-between gap-6 text-left group cursor-pointer"
                >
                  <span className="font-display text-xl sm:text-2xl text-[#1A1A1F] group-hover:text-[#B8741A] transition-colors">
                    {faq.question}
                  </span>
                  <span
                    className={cn(
                      'h-9 w-9 rounded-full border border-[#E6DFCF] bg-[#FAF7F0] flex items-center justify-center shrink-0 transition-all duration-300',
                      isOpen
                        ? 'rotate-45 border-[#D4A24C] bg-[#D4A24C] text-[#1A1A1F]'
                        : 'text-[#1A1A1F] group-hover:border-[#D4A24C]'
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
                      <p className="pb-6 pr-12 text-sm sm:text-[15px] text-[#6B6872] leading-relaxed">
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
