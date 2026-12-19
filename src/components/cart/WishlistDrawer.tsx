import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCatalogProducts } from '../../store/useTenant';
import { useStore } from '../../store/useStore';
import { ProductVial } from '../ui/ProductVial';
import { formatCurrency } from '../../utils/format';

export const WishlistDrawer: React.FC = () => {
  const open = useStore((s) => s.wishlistOpen);
  const setOpen = useStore((s) => s.setWishlistOpen);
  const wishlist = useStore((s) => s.wishlist);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const addToCart = useStore((s) => s.addToCart);
  const pushToast = useStore((s) => s.pushToast);

  const PRODUCTS = useCatalogProducts();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[80] bg-[var(--brand-primary)]/55 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label="Saved programs"
            className="fixed top-0 right-0 bottom-0 z-[85] w-full max-w-[420px] bg-[var(--brand-surface)] border-l border-[var(--brand-border)] shadow-2xl flex flex-col"
          >
            <div className="px-6 py-5 border-b border-[var(--brand-border)] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Heart className="w-5 h-5 text-[var(--brand-accent)]" />
                <h2 className="font-display text-2xl text-[var(--brand-ink)]">Saved</h2>
                <span className="text-xs text-[var(--brand-muted)] tabular-nums">({savedProducts.length})</span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close saved drawer"
                className="h-10 w-10 rounded-full border border-[var(--brand-border)] flex items-center justify-center text-[var(--brand-ink)] hover:border-[var(--brand-accent)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {savedProducts.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <div className="mx-auto h-14 w-14 rounded-full bg-[var(--brand-surface-2)] border border-[var(--brand-border)] flex items-center justify-center text-[var(--brand-accent)]">
                    <Heart className="w-6 h-6" />
                  </div>
                  <p className="font-display text-2xl text-[var(--brand-ink)]">Nothing saved yet</p>
                  <p className="text-sm text-[var(--brand-muted)]">
                    Tap the heart icon on any program to revisit it whenever you are ready.
                  </p>
                </div>
              ) : (
                savedProducts.map((product) => (
                  <div
                    key={product.id}
                    className="rounded-2xl bg-white border border-[var(--brand-border)] p-4 flex gap-3.5 items-center"
                  >
                    <div className="w-18 h-18 rounded-xl overflow-hidden shrink-0">
                      <ProductVial
                        variant={product.vialVariant}
                        photoUrl={product.photoUrl}
                        sublabel={product.accentLabel}
                        alt={product.name}
                        compact
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] uppercase tracking-[0.16em] text-[var(--brand-accent)] font-semibold">
                        {product.categoryLabel}
                      </p>
                      <h3 className="font-display text-lg text-[var(--brand-ink)] truncate">
                        {product.name}
                      </h3>
                      <p className="text-xs text-[var(--brand-muted)] mt-0.5 tabular-nums">
                        {formatCurrency(product.monthlyPrice)}/mo
                      </p>
                      <div className="mt-2.5 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            addToCart(product.id, 'quarterly', 1, true);
                            setOpen(false);
                            pushToast(`${product.name} moved to bag`, undefined, 'success');
                          }}
                          className="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-gold-gradient text-[var(--brand-ink)] px-3 py-1.5 rounded-full cursor-pointer"
                        >
                          <ShoppingBag className="w-3 h-3" />
                          Add to bag
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="p-1.5 text-[var(--brand-muted)] hover:text-[#FF5C6C] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
