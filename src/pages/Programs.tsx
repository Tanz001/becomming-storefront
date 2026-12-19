import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { useBrand, useCatalogCategories, useCatalogProducts } from '../store/useTenant';
import { ProductCard } from '../components/product/ProductCard';
import type { BillingPlan } from '../types';
import { cn } from '../utils/format';

export const Programs: React.FC = () => {
  const brand = useBrand();
  const products = useCatalogProducts();
  const categories = useCatalogCategories();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [plan, setPlan] = useState<BillingPlan>('monthly');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const catOk = category === 'all' || p.category === category;
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [products, category, query]);

  return (
    <div className="bg-[var(--brand-surface)] pt-28 pb-24 px-5 md:px-8">
      <div className="max-w-[1280px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="eyebrow">{brand?.brandName || 'Clinic'} programs</p>
          <h1 className="font-display text-4xl sm:text-6xl mt-3 leading-[1.05]">
            Care selected for this storefront.
          </h1>
          <p className="mt-4 text-[var(--brand-muted)] leading-relaxed">
            {brand?.tagline ||
              'Browse assigned programs, compare monthly or quarterly plans, and start a discreet online review.'}
          </p>
        </motion.div>

        <div className="mt-10 flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
          <div className="relative max-w-md w-full">
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[var(--brand-muted)]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search programs"
              className="w-full h-12 rounded-full border border-[var(--brand-border)] bg-white pl-11 pr-4 text-sm focus:outline-none focus:border-[var(--brand-accent)]"
            />
          </div>
          <div className="flex gap-2">
            {(['monthly', 'quarterly'] as BillingPlan[]).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setPlan(id)}
                className={cn(
                  'h-11 px-4 rounded-full text-sm border transition-colors',
                  plan === id
                    ? 'bg-[var(--brand-ink)] text-[var(--brand-surface)] border-[var(--brand-ink)]'
                    : 'border-[var(--brand-border)]'
                )}
              >
                {id === 'monthly' ? 'Monthly' : 'Quarterly'}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCategory('all')}
            className={cn(
              'h-10 px-4 rounded-full text-sm border',
              category === 'all'
                ? 'border-[var(--brand-accent)] bg-[var(--brand-accent)]/15'
                : 'border-[var(--brand-border)]'
            )}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={cn(
                'h-10 px-4 rounded-full text-sm border',
                category === cat.id
                  ? 'border-[var(--brand-accent)] bg-[var(--brand-accent)]/15'
                  : 'border-[var(--brand-border)]'
              )}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-16 text-center py-16 rounded-[28px] border border-[var(--brand-border)] bg-white">
            <h2 className="font-display text-3xl">No programs match</h2>
            <p className="mt-2 text-sm text-[var(--brand-muted)]">Try another search or category.</p>
            <Link to="/" className="inline-flex mt-6 btn-primary-gold px-6 py-3 text-sm">
              Back home
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} plan={plan} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
