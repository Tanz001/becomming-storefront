import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { useCatalogCategories } from '../../store/useTenant';
import { scrollToTarget } from '../../hooks/useLenis';
import { ProductVial } from '../ui/ProductVial';
import { cn } from '../../utils/format';

export const CategoryShowcase: React.FC = () => {
  const setActiveCategory = useStore((s) => s.setActiveCategory);
  const CATEGORIES = useCatalogCategories();

  const handleSelect = (categoryId: string) => {
    setActiveCategory(categoryId);
    scrollToTarget('#programs');
  };

  return (
    <section
      id="categories"
      className="bg-[var(--brand-surface)] py-[72px] lg:py-[120px]"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-8">
        <div
          data-reveal
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div className="space-y-3">
            <p className="eyebrow">Targeted Care Paths</p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[var(--brand-ink)] leading-[1.08] text-balance">
              Find your path.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[var(--brand-muted)] max-w-md leading-relaxed">
            Explore physician-guided programs tailored to every chapter of your well-being. Select any category to filter the collection below.
          </p>
        </div>

        <div
          data-reveal-grid
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {CATEGORIES.map((tile) => (
            <button
              key={tile.id}
              type="button"
              onClick={() => handleSelect(tile.id)}
              className="group relative aspect-[4/3] rounded-[24px] overflow-hidden text-left cursor-pointer border border-[var(--brand-border)] transition-all duration-500 hover:border-[var(--brand-accent)]/60 hover:shadow-[0_24px_54px_rgba(15,15,18,0.14)]"
            >
              <div className="w-full h-full">
                <ProductVial
                  variant={tile.vialVariant}
                  sublabel={tile.eyebrow}
                  photoUrl={tile.imageUrl}
                  alt={tile.title}
                />
              </div>

              {/* Scrim */}
              <div
                aria-hidden="true"
                className={cn(
                  'absolute inset-0 transition-opacity duration-500',
                  tile.imageUrl
                    ? 'bg-gradient-to-t from-[var(--brand-primary)]/88 via-[var(--brand-primary)]/35 to-transparent group-hover:from-[var(--brand-primary)]/92'
                    : 'bg-gradient-to-t from-[var(--brand-primary)]/85 via-[var(--brand-primary)]/25 to-transparent'
                )}
              />

              {/* Content overlay */}
              <div className="absolute inset-0 p-7 flex flex-col justify-between">
                <div className="flex items-start justify-between gap-4">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[var(--brand-accent-soft)] font-semibold">
                    {tile.eyebrow}
                  </span>
                  <span className="h-10 w-10 rounded-full bg-[var(--brand-surface)]/15 backdrop-blur-md border border-[var(--brand-surface)]/25 text-[var(--brand-surface)] flex items-center justify-center transition-all duration-400 group-hover:bg-[var(--brand-accent)] group-hover:border-[var(--brand-accent)] group-hover:text-[var(--brand-ink)] group-hover:rotate-45">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl sm:text-3xl text-[var(--brand-surface)] leading-tight">
                    {tile.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--brand-surface)]/75 mt-1.5 line-clamp-2">
                    {tile.description}
                  </p>
                  <div className="mt-3 pt-3 border-t border-[var(--brand-surface)]/15 flex items-center justify-between text-xs text-[var(--brand-accent-soft)] opacity-85 group-hover:opacity-100 transition-opacity">
                    <span className="tracking-[0.12em] uppercase font-medium tabular-nums">
                      {tile.programCount} {tile.programCount === 1 ? 'Program' : 'Programs'}
                    </span>
                    <span className="translate-x-0 group-hover:translate-x-1 transition-transform">
                      Explore collection →
                    </span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
