import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Eye, Heart, ShoppingBag, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BillingPlan, Product } from '../../types';
import { useBrand } from '../../store/useTenant';
import { ProductVial } from '../ui/ProductVial';
import { cn, formatCurrency, getPlanMonthlyPrice } from '../../utils/format';
import { useStore } from '../../store/useStore';
import { flyToCart } from '../../utils/flyToCart';

interface ProductCardProps {
  product: Product;
  plan: BillingPlan;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, plan }) => {
  const mediaRef = useRef<HTMLDivElement>(null);
  const addToCart = useStore((s) => s.addToCart);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const wishlist = useStore((s) => s.wishlist);
  const setQuickViewProductId = useStore((s) => s.setQuickViewProductId);
  const pushToast = useStore((s) => s.pushToast);
  const brandName = useBrand()?.brandName || 'RX';

  const isSaved = wishlist.includes(product.id);
  const displayPrice = getPlanMonthlyPrice(product.monthlyPrice, plan);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    flyToCart(mediaRef.current, () => {
      addToCart(product.id, plan, 1, false);
      pushToast(
        `${product.name} added`,
        `${plan === 'quarterly' ? 'Quarterly plan (Save 15%)' : 'Monthly plan'} · ${formatCurrency(displayPrice)}/mo`,
        'success'
      );
    });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
    pushToast(
      isSaved ? 'Removed from saved' : 'Saved to your list',
      product.name
    );
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="group product-card-elevate rounded-[24px] bg-white border border-[var(--brand-border)] overflow-hidden flex flex-col h-full"
    >
      {/* Visual container */}
      <div
        ref={mediaRef}
        onClick={() => setQuickViewProductId(product.id)}
        className="relative aspect-[4/3] w-full overflow-hidden cursor-pointer bg-[var(--brand-surface-2)]"
      >
        <ProductVial
          variant={product.vialVariant}
          label={brandName.slice(0, 12).toUpperCase()}
          sublabel={product.accentLabel}
          photoUrl={product.photoUrl}
          alt={product.name}
        />

        {/* Subtle editorial text kicker top-left */}
        {product.tag && (
          <span className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.2em] font-semibold bg-[var(--brand-surface)]/90 backdrop-blur-sm text-[var(--brand-ink)] px-3 py-1.5 rounded-full">
            {product.tag}
          </span>
        )}

        {/* Wishlist heart top-right */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={isSaved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
          className="absolute top-3.5 right-3.5 h-10 w-10 rounded-full bg-[var(--brand-surface)]/90 backdrop-blur-sm text-[var(--brand-ink)] flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
        >
          <Heart
            className={cn(
              'w-4 h-4 transition-colors',
              isSaved ? 'fill-[var(--brand-accent)] text-[var(--brand-accent)]' : 'text-[var(--brand-ink)]'
            )}
          />
        </button>

        {/* Slide-up hover Add to Cart bar */}
        <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 translate-y-16 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 focus-within:translate-y-0 focus-within:opacity-100 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]">
          <button
            type="button"
            onClick={handleAdd}
            className="flex-1 btn-primary-gold py-2.5 px-4 text-xs inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Add to cart
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setQuickViewProductId(product.id);
            }}
            aria-label={`Quick view ${product.name}`}
            className="h-9 w-9 rounded-full bg-[var(--brand-ink)] text-[var(--brand-surface)] flex items-center justify-center hover:bg-[var(--brand-accent)] hover:text-[var(--brand-ink)] transition-colors cursor-pointer shrink-0"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="eyebrow">{product.categoryLabel}</span>
          <span className="inline-flex items-center gap-1 text-xs text-[var(--brand-muted)] tabular-nums">
            <Star className="w-3.5 h-3.5 fill-[var(--brand-accent)] text-[var(--brand-accent)]" />
            <span className="font-medium text-[var(--brand-ink)]">{product.rating.toFixed(1)}</span>
            <span>({product.reviewCount.toLocaleString()})</span>
          </span>
        </div>

        <Link
          to={`/p/${product.slug}`}
          className="text-left cursor-pointer group/title"
        >
          <h3 className="font-display text-2xl text-[var(--brand-ink)] leading-snug group-hover/title:text-[var(--brand-accent-deep)] transition-colors">
            {product.name}
          </h3>
        </Link>

        <p className="text-sm text-[var(--brand-muted)] mt-2 leading-relaxed">
          {product.subtitle}
        </p>

        {product.rxRequired && (
          <p className="text-[11px] text-[var(--brand-muted)] mt-3 leading-snug pt-3 border-t border-[var(--brand-border)]/75">
            Prescription required · Free online consultation with a licensed provider
          </p>
        )}

        <div className="mt-auto pt-5 flex items-end justify-between gap-3">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-display text-[var(--brand-ink)] tabular-nums">
                {formatCurrency(displayPrice)}
              </span>
              <span className="text-xs text-[var(--brand-muted)]">/ month</span>
            </div>
            {plan === 'quarterly' ? (
              <p className="text-[11px] text-[var(--brand-accent-deep)] font-medium mt-0.5 tabular-nums">
                Save 15% vs {formatCurrency(product.monthlyPrice)}/mo
              </p>
            ) : (
              <p className="text-[11px] text-[var(--brand-muted)] mt-0.5">
                {product.dosageForm}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={handleAdd}
              className="btn-primary-gold px-4 py-2 text-xs cursor-pointer"
            >
              Add
            </button>
          </div>
          <button
            type="button"
            onClick={() => setQuickViewProductId(product.id)}
            className="hidden lg:inline-flex text-xs font-medium text-[var(--brand-ink)] border-b border-[var(--brand-accent)] pb-0.5 hover:text-[var(--brand-accent-deep)] transition-colors cursor-pointer"
          >
            Quick view
          </button>
        </div>
      </div>
    </motion.article>
  );
};
