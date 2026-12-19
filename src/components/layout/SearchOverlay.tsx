import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { useCatalogProducts } from '../../store/useTenant';
import { useStore } from '../../store/useStore';
import { formatCurrency } from '../../utils/format';
import { ProductVial } from '../ui/ProductVial';

export const SearchOverlay: React.FC = () => {
  const searchOpen = useStore((s) => s.searchOpen);
  const setSearchOpen = useStore((s) => s.setSearchOpen);
  const setQuickViewProductId = useStore((s) => s.setQuickViewProductId);
  const PRODUCTS = useCatalogProducts();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const suggestions = useMemo(
    () => Array.from(new Set(PRODUCTS.map((p) => p.categoryLabel))).slice(0, 4),
    [PRODUCTS]
  );
  const searchHint = suggestions.length
    ? `Search ${suggestions.join(', ')}...`
    : 'Search programs...';

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 120);
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setSearchOpen(false);
      };
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    } else {
      setQuery('');
    }
  }, [searchOpen, setSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.accentLabel.toLowerCase().includes(q)
    );
  }, [query, PRODUCTS]);

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-[80] bg-[var(--brand-surface)]/96 backdrop-blur-2xl flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Search programs"
        >
          <div className="max-w-[1040px] w-full mx-auto px-6 py-8 flex flex-col h-full">
            <div className="flex items-center justify-between mb-8">
              <span className="eyebrow">Search Programs</span>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="h-11 w-11 rounded-full border border-[var(--brand-border)] flex items-center justify-center text-[var(--brand-ink)] hover:border-[var(--brand-accent)] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative mb-8">
              <Search className="w-6 h-6 text-[var(--brand-accent)] absolute left-0 top-1/2 -translate-y-1/2" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={searchHint}

                className="w-full bg-transparent border-b border-[var(--brand-border)] focus:border-[var(--brand-accent)] pl-10 pr-4 py-4 font-display text-2xl sm:text-4xl text-[var(--brand-ink)] placeholder:text-[var(--brand-muted)]/55 focus:outline-none transition-colors"
              />
            </div>

            <div className="flex items-center justify-between mb-4">
              <p className="text-xs text-[var(--brand-muted)] uppercase tracking-[0.16em]">
                {query.trim() ? `${results.length} matching programs` : 'Popular programs'}
              </p>
              <div className="hidden sm:flex items-center gap-3 text-xs text-[var(--brand-muted)]">
                {suggestions.map((term) => (

                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="hover:text-[var(--brand-accent-deep)] border-b border-transparent hover:border-[var(--brand-accent)] transition-colors cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 overflow-y-auto pb-8">
              {results.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    setQuickViewProductId(product.id);
                  }}
                  className="group text-left rounded-[20px] bg-white border border-[var(--brand-border)] p-3.5 hover:border-[var(--brand-accent)] transition-all flex items-center gap-4 cursor-pointer"
                >
                  <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0">
                    <ProductVial
                      variant={product.vialVariant}
                      sublabel={product.accentLabel}
                      photoUrl={product.photoUrl}
                      alt={product.name}
                      compact
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--brand-accent)] font-semibold">
                      {product.categoryLabel}
                    </p>
                    <p className="font-display text-lg text-[var(--brand-ink)] truncate mt-0.5">
                      {product.name}
                    </p>
                    <div className="flex items-center justify-between mt-1.5">
                      <span className="text-sm font-medium text-[var(--brand-ink)] tabular-nums">
                        {formatCurrency(product.monthlyPrice)}
                        <span className="text-xs text-[var(--brand-muted)]">/mo</span>
                      </span>
                      <ArrowRight className="w-4 h-4 text-[var(--brand-muted)] group-hover:text-[var(--brand-accent)] group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                </button>
              ))}
              {results.length === 0 && (
                <div className="col-span-full py-16 text-center">
                  <p className="font-display text-2xl text-[var(--brand-ink)]">
                    No programs found for &ldquo;{query}&rdquo;
                  </p>
                  <p className="text-sm text-[var(--brand-muted)] mt-2">
                    Try searching for weight management, longevity, skin, or hair restoration.
                  </p>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
