import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HOW_IT_WORKS_STEPS } from '../data/content';
import { useBrand } from '../store/useTenant';
import { MagneticButton } from '../components/ui/MagneticButton';

export const About: React.FC = () => {
  const brand = useBrand();
  const brandName = (brand?.brandName || 'This clinic').trim();

  return (
    <div className="bg-[var(--brand-surface)] pt-28 pb-24">
      <section className="max-w-[1100px] mx-auto px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow">About {brandName}</p>
          <h1 className="font-display text-4xl sm:text-6xl mt-3 leading-[1.05] max-w-3xl">
            Care from {brandName}, reviewed before anything ships.
          </h1>
          <p className="mt-5 max-w-2xl text-[var(--brand-muted)] leading-relaxed">
            {brand?.tagline ? `${brand.tagline}. ` : ''}
            {brandName} offers assigned wellness programs through a private online experience. Intake,
            licensed provider review, and pharmacy fulfillment stay with the clinical network. This
            storefront carries the clinic name, colors, and prices patients see.
          </p>
        </motion.div>
      </section>

      <section className="max-w-[1100px] mx-auto px-5 md:px-8 mt-16 grid md:grid-cols-2 gap-6">
        {HOW_IT_WORKS_STEPS.map((step, index) => (
          <motion.article
            key={step.number}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-[24px] bg-white border border-[var(--brand-border)] p-7"
          >
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--brand-accent)]">
              {step.eyebrow}
            </p>
            <h2 className="font-display text-3xl mt-3">{step.title}</h2>
            <p className="mt-3 text-sm text-[var(--brand-muted)] leading-relaxed">{step.description}</p>
            <p className="mt-5 text-xs text-[var(--brand-ink)]">{step.detail}</p>
          </motion.article>
        ))}
      </section>

      <section className="max-w-[1100px] mx-auto px-5 md:px-8 mt-16">
        <div className="rounded-[28px] bg-[var(--brand-primary)] text-[var(--brand-on-primary)] p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-3xl">Ready to review programs?</h2>
            <p className="mt-2 text-sm opacity-75">Browse the catalog assigned to {brandName}.</p>
          </div>
          <Link to="/programs">
            <MagneticButton variant="gold" size="lg">
              View programs
            </MagneticButton>
          </Link>
        </div>
      </section>
    </div>
  );
};
