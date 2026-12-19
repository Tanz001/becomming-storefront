import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../../data/catalog';
import { BillingPlan, CategoryId, SortOption } from '../../types';
import { useStore } from '../../store/useStore';
import { ProductCard } from '../product/ProductCard';
import { cn } from '../../utils/format';

export const ProductsSection: React.FC = () => {
  const activeCategory = useStore((s) => s.activeCategory);
  const setActiveCategory = useStore((s) => s.setActiveCategory);

  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [query, setQuery] = useState('');
  const [plan, setPlan] = useState<BillingPlan>('quarterly');
  const [isLoading, setIsLoading] = useState(false);

  // Brief subtle skeleton shimmer on category change for polished responsiveness
  useEffect(() => {
    setIsLoading(true);
    const id = window.setTimeout(() => setIsLoading(false), 180);
    return () => window.clearTimeout(id);
  }, [activeCategory]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const catMatch = activeCategory === 'all' || p.category === activeCategory;
      const qMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.accentLabel.toLowerCase().includes(q);
      return catMatch && qMatch;
    });

    switch (sortBy) {
      case 'price-asc':
        list = [...list].sort((a, b) => a.monthlyPrice - b.monthlyPrice);
        break;
      case 'price-desc':
        list = [...list].sort((a, b) => b.monthlyPrice - a.monthlyPrice);
        break;
      case 'popular':
        list = [...list].sort((a, b) => b.popularityScore - a.popularityScore);
        break;
      default:
        list = [...list].sort((a, b) => a.featuredRank - b.featuredRank);
    }

    return list;
  }, [activeCategory, sortBy, query]);

  const filterOptions: Array<{ id: CategoryId; label: string }> = [
    { id: 'all', label: 'All Programs' },
    ...CATEGORIES.map((c) => ({ id: c.id, label: c.title })),
  ];

  return (
    <section
      id="programs"
      className="bg-[#F3EEE2] py-[72px] lg:py-[120px] border-t border-[#E6DFCF]"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-8">
        {/* Heading + Billing Toggle */}
        <div
          data-reveal
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10"
        >
          <div className="space-y-3">
            <p className="eyebrow">The Collection</p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#1A1A1F] leading-[1.08] text-balance">
              Programs designed around you.
            </h2>
          </div>

          {/* Monthly / Quarterly billing toggle */}
          <div className="inline-flex items-center p-1.5 rounded-full bg-[#FAF7F0] border border-[#E6DFCF] self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setPlan('monthly')}
              className={cn(
                'px-5 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap',
                plan === 'monthly'
                  ? 'bg-[#1A1A1F] text-[#FAF7F0] shadow-sm'
                  : 'text-[#6B6872] hover:text-[#1A1A1F]'
              )}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setPlan('quarterly')}
              className={cn(
                'px-5 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap',
                plan === 'quarterly'
                  ? 'bg-gold-gradient text-[#1A1A1F] shadow-sm'
                  : 'text-[#6B6872] hover:text-[#1A1A1F]'
              )}
            >
              Quarterly
              <span
                className={cn(
                  'text-[10px] tracking-[0.06em] uppercase font-bold',
                  plan === 'quarterly' ? 'text-[#1A1A1F]/80' : 'text-[#B8741A]'
                )}
              >
                Save 15%
              </span>
            </button>
          </div>
        </div>

        {/* Sticky Controls Toolbar */}
        <div className="sticky top-20 z-30 -mx-5 px-5 md:mx-0 md:px-0 py-4 mb-8 bg-[#F3EEE2]/92 backdrop-blur-lg border-y border-[#E6DFCF]/90 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Scrollable Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 no-scrollbar">
              {filterOptions.map((opt) => {
                const active = activeCategory === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setActiveCategory(opt.id)}
                    className={cn(
                      'px-4 py-2 rounded-full text-xs font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer border',
                      active
                        ? 'bg-[#1A1A1F] text-[#FAF7F0] border-[#1A1A1F]'
                        : 'bg-[#FAF7F0] text-[#6B6872] border-[#E6DFCF] hover:border-[#D4A24C] hover:text-[#1A1A1F]'
                    )}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {/* Search + Sort */}
            <div className="flex items-center gap-3 shrink-0">
              <div className="relative flex-1 sm:w-56">
                <Search className="w-4 h-4 text-[#6B6872] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter programs..."
                  aria-label="Filter programs by keyword"
                  className="w-full h-10 rounded-[14px] bg-[#FAF7F0] border border-[#E6DFCF] pl-9 pr-8 text-xs text-[#1A1A1F] placeholder:text-[#6B6872]/70 focus:border-[#D4A24C] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear filter"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B6872] hover:text-[#1A1A1F] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="relative flex items-center">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#D4A24C] absolute left-3.5 pointer-events-none" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  aria-label="Sort programs"
                  className="h-10 rounded-[14px] bg-[#FAF7F0] border border-[#E6DFCF] pl-9 pr-4 text-xs font-medium text-[#1A1A1F] focus:border-[#D4A24C] focus:outline-none cursor-pointer"
                >
                  <option value="featured">Featured</option>
                  <option value="popular">Most Popular</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Count line */}
        <div className="flex items-center justify-between mb-6 text-xs text-[#6B6872]">
          <p className="tabular-nums">
            Showing <strong className="text-[#1A1A1F]">{filteredProducts.length}</strong>{' '}
            {filteredProducts.length === 1 ? 'program' : 'programs'}
            {activeCategory !== 'all' && (
              <>
                {' '}in{' '}
                <strong className="text-[#1A1A1F]">
                  {CATEGORIES.find((c) => c.id === activeCategory)?.title}
                </strong>
              </>
            )}
          </p>
          {(activeCategory !== 'all' || query) && (
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setQuery('');
              }}
              className="text-[#B8741A] border-b border-[#D4A24C] pb-0.5 hover:text-[#1A1A1F] cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Product Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="rounded-[24px] bg-white border border-[#E6DFCF] overflow-hidden animate-pulse"
              >
                <div className="aspect-[4/3] bg-[#E6DFCF]/60" />
                <div className="p-6 space-y-3">
                  <div className="h-3 w-24 rounded bg-[#E6DFCF]" />
                  <div className="h-7 w-2/3 rounded bg-[#E6DFCF]" />
                  <div className="h-4 w-full rounded bg-[#E6DFCF]/70" />
                  <div className="h-8 w-28 rounded bg-[#E6DFCF] mt-4" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} plan={plan} />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="rounded-[24px] bg-white border border-[#E6DFCF] py-20 px-6 text-center">
            <p className="font-display text-3xl text-[#1A1A1F]">No matching programs</p>
            <p className="text-sm text-[#6B6872] mt-2 max-w-md mx-auto">
              Adjust your search term or browse all 12 physician-guided programs across our six specialties.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setQuery('');
              }}
              className="mt-6 btn-primary-gold px-7 py-3 text-sm cursor-pointer"
            >
              Show All Programs
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
