import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Eye, Heart, ShoppingBag, Star } from 'lucide-react';
import { BillingPlan, Product } from '../../types';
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
      className="group product-card-elevate rounded-[24px] bg-white border border-[#E6DFCF] overflow-hidden flex flex-col h-full"
    >
      {/* Visual container */}
      <div
        ref={mediaRef}
        onClick={() => setQuickViewProductId(product.id)}
        className="relative aspect-[4/3] w-full overflow-hidden cursor-pointer bg-[#F3EEE2]"
      >
        <ProductVial
          variant={product.vialVariant}
          sublabel={product.accentLabel}
          photoUrl={product.photoUrl}
          alt={product.name}
        />

        {/* Subtle editorial text kicker top-left */}
        {product.tag && (
          <span className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.2em] font-semibold bg-[#FAF7F0]/90 backdrop-blur-sm text-[#1A1A1F] px-3 py-1.5 rounded-full">
            {product.tag}
          </span>
        )}

        {/* Wishlist heart top-right */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={isSaved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
          className="absolute top-3.5 right-3.5 h-10 w-10 rounded-full bg-[#FAF7F0]/90 backdrop-blur-sm text-[#1A1A1F] flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
        >
          <Heart
            className={cn(
              'w-4 h-4 transition-colors',
              isSaved ? 'fill-[#D4A24C] text-[#D4A24C]' : 'text-[#1A1A1F]'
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
            className="h-9 w-9 rounded-full bg-[#1A1A1F] text-[#FAF7F0] flex items-center justify-center hover:bg-[#D4A24C] hover:text-[#1A1A1F] transition-colors cursor-pointer shrink-0"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="eyebrow">{product.categoryLabel}</span>
          <span className="inline-flex items-center gap-1 text-xs text-[#6B6872] tabular-nums">
            <Star className="w-3.5 h-3.5 fill-[#D4A24C] text-[#D4A24C]" />
            <span className="font-medium text-[#1A1A1F]">{product.rating.toFixed(1)}</span>
            <span>({product.reviewCount.toLocaleString()})</span>
          </span>
        </div>

        <button
          type="button"
          onClick={() => setQuickViewProductId(product.id)}
          className="text-left cursor-pointer group/title"
        >
          <h3 className="font-display text-2xl text-[#1A1A1F] leading-snug group-hover/title:text-[#B8741A] transition-colors">
            {product.name}
          </h3>
        </button>

        <p className="text-sm text-[#6B6872] mt-2 leading-relaxed">
          {product.subtitle}
        </p>

        {product.rxRequired && (
          <p className="text-[11px] text-[#6B6872] mt-3 leading-snug pt-3 border-t border-[#E6DFCF]/75">
            Prescription required · Free online consultation with a licensed provider
          </p>
        )}

        <div className="mt-auto pt-5 flex items-end justify-between gap-3">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-display text-[#1A1A1F] tabular-nums">
                {formatCurrency(displayPrice)}
              </span>
              <span className="text-xs text-[#6B6872]">/ month</span>
            </div>
            {plan === 'quarterly' ? (
              <p className="text-[11px] text-[#B8741A] font-medium mt-0.5 tabular-nums">
                Save 15% vs {formatCurrency(product.monthlyPrice)}/mo
              </p>
            ) : (
              <p className="text-[11px] text-[#6B6872] mt-0.5">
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
            className="hidden lg:inline-flex text-xs font-medium text-[#1A1A1F] border-b border-[#D4A24C] pb-0.5 hover:text-[#B8741A] transition-colors cursor-pointer"
          >
            Quick view
          </button>
        </div>
      </div>
    </motion.article>
  );
};
