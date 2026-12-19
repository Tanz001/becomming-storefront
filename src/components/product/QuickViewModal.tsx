import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  ChevronDown,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react';
import { useCatalogProducts } from '../../store/useTenant';
import { useStore } from '../../store/useStore';
import { BillingPlan } from '../../types';
import { ProductVial } from '../ui/ProductVial';
import { MagneticButton } from '../ui/MagneticButton';
import { cn, formatCurrency, getPlanChargePrice, getPlanMonthlyPrice } from '../../utils/format';

export const QuickViewModal: React.FC = () => {
  const navigate = useNavigate();
  const productId = useStore((s) => s.quickViewProductId);
  const setQuickViewProductId = useStore((s) => s.setQuickViewProductId);
  const addToCart = useStore((s) => s.addToCart);
  const wishlist = useStore((s) => s.wishlist);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const pushToast = useStore((s) => s.pushToast);

  const PRODUCTS = useCatalogProducts();
  const product = PRODUCTS.find((p) => p.id === productId) ?? null;

  const [plan, setPlan] = useState<BillingPlan>('quarterly');
  const [quantity, setQuantity] = useState(1);
  const [activeSlide, setActiveSlide] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    if (product) {
      setPlan('quarterly');
      setQuantity(1);
      setActiveSlide(0);
      setOpenFaq(0);
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setQuickViewProductId(null);
      };
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    }
  }, [product, setQuickViewProductId]);

  const isSaved = product ? wishlist.includes(product.id) : false;

  const monthlyEquivalent = product ? getPlanMonthlyPrice(product.monthlyPrice, plan) : 0;
  const totalCharge = product ? getPlanChargePrice(product.monthlyPrice, plan) * quantity : 0;

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={() => setQuickViewProductId(null)}
          className="fixed inset-0 z-[85] bg-[var(--brand-primary)]/65 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={product.name}
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative w-full max-w-[1040px] max-h-[90vh] overflow-y-auto rounded-[28px] bg-[var(--brand-surface)] border border-[var(--brand-border)] shadow-2xl grid lg:grid-cols-12"
          >
            <button
              type="button"
              onClick={() => setQuickViewProductId(null)}
              aria-label="Close quick view"
              className="absolute top-4 right-4 z-20 h-10 w-10 rounded-full bg-white/90 border border-[var(--brand-border)] text-[var(--brand-ink)] flex items-center justify-center hover:border-[var(--brand-accent)] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Gallery Column */}
            <div className="lg:col-span-5 bg-[var(--brand-surface-2)] p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="aspect-[4/4] rounded-[20px] overflow-hidden border border-[var(--brand-border)]">
                {activeSlide === 0 ? (
                  <ProductVial
                    variant={product.vialVariant}
                    sublabel={product.accentLabel}
                    photoUrl={product.photoUrl}
                    alt={product.name}
                  />
                ) : (
                  <ProductVial
                    variant={product.vialVariant}
                    sublabel={product.accentLabel}
                    alt={`${product.name} apothecary bottle`}
                  />
                )}
              </div>

              {product.photoUrl && (
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveSlide(0)}
                    className={cn(
                      'aspect-[4/3] rounded-2xl overflow-hidden border-2 transition-colors cursor-pointer',
                      activeSlide === 0 ? 'border-[var(--brand-accent)]' : 'border-transparent opacity-70 hover:opacity-100'
                    )}
                  >
                    <ProductVial
                      variant={product.vialVariant}
                      photoUrl={product.photoUrl}
                      alt="Campaign photo"
                      compact
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSlide(1)}
                    className={cn(
                      'aspect-[4/3] rounded-2xl overflow-hidden border-2 transition-colors cursor-pointer',
                      activeSlide === 1 ? 'border-[var(--brand-accent)]' : 'border-transparent opacity-70 hover:opacity-100'
                    )}
                  >
                    <ProductVial
                      variant={product.vialVariant}
                      sublabel={product.accentLabel}
                      alt="Apothecary vessel"
                      compact
                    />
                  </button>
                </div>
              )}

              <div className="rounded-2xl bg-white/80 border border-[var(--brand-border)] p-4 space-y-2">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--brand-accent)] font-semibold">
                  How It Works
                </p>
                <ol className="space-y-2 text-xs text-[var(--brand-muted)]">
                  {product.howItWorks.map((step, i) => (
                    <li key={i} className="flex gap-2.5">
                      <span className="font-semibold text-[var(--brand-ink)] tabular-nums">0{i + 1}.</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Details Column */}
            <div className="lg:col-span-7 p-6 sm:p-10 space-y-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="eyebrow">{product.categoryLabel}</span>
                  <span className="text-[var(--brand-border)]">·</span>
                  <span className="inline-flex items-center gap-1 text-xs text-[var(--brand-muted)] tabular-nums">
                    <Star className="w-3.5 h-3.5 fill-[var(--brand-accent)] text-[var(--brand-accent)]" />
                    <strong className="text-[var(--brand-ink)]">{product.rating.toFixed(1)}</strong> ({product.reviewCount.toLocaleString()} reviews)
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl text-[var(--brand-ink)] leading-tight pr-8">
                  {product.name}
                </h2>
                <p className="text-sm text-[var(--brand-muted)] mt-3 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {product.rxRequired && (
                <div className="flex items-start gap-3 rounded-2xl bg-[var(--brand-surface-2)] border border-[var(--brand-border)] px-4 py-3 text-xs text-[var(--brand-ink)]">
                  <ShieldCheck className="w-4 h-4 text-[var(--brand-accent)] shrink-0 mt-0.5" />
                  <span>
                    <strong>Prescription required:</strong> complete a free online consultation with a licensed provider. Prescribed only if clinically appropriate.
                  </span>
                </div>
              )}

              {/* Plan Selector */}
              <div className="space-y-3">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-muted)]">
                  Select Cadence
                </span>
                <div className="grid sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPlan('monthly')}
                    className={cn(
                      'rounded-2xl border p-4 text-left transition-all cursor-pointer',
                      plan === 'monthly'
                        ? 'border-[var(--brand-accent)] bg-white shadow-[0_8px_24px_rgba(212,162,76,0.14)]'
                        : 'border-[var(--brand-border)] bg-white/60 hover:border-[var(--brand-accent)]/50'
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-[var(--brand-ink)]">Monthly Plan</span>
                      <span className="text-sm font-display text-[var(--brand-ink)] tabular-nums">
                        {formatCurrency(product.monthlyPrice)}/mo
                      </span>
                    </div>
                    <p className="text-xs text-[var(--brand-muted)] mt-1">Flexible month-to-month delivery</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPlan('quarterly')}
                    className={cn(
                      'rounded-2xl border p-4 text-left transition-all cursor-pointer',
                      plan === 'quarterly'
                        ? 'border-[var(--brand-accent)] bg-white shadow-[0_8px_24px_rgba(212,162,76,0.14)]'
                        : 'border-[var(--brand-border)] bg-white/60 hover:border-[var(--brand-accent)]/50'
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-[var(--brand-ink)]">Quarterly</span>
                      <span className="text-sm font-display text-[var(--brand-accent-deep)] tabular-nums">
                        {formatCurrency(getPlanMonthlyPrice(product.monthlyPrice, 'quarterly'))}/mo
                      </span>
                    </div>
                    <p className="text-xs text-[var(--brand-accent-deep)] font-medium mt-1">
                      Save 15% · Billed every 3 months
                    </p>
                  </button>
                </div>
              </div>

              {/* Quantity + Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <div className="inline-flex items-center rounded-full border border-[var(--brand-border)] bg-white h-12 px-2">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="h-8 w-8 rounded-full flex items-center justify-center text-[var(--brand-ink)] hover:bg-[var(--brand-surface-2)] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(6, q + 1))}
                    aria-label="Increase quantity"
                    className="h-8 w-8 rounded-full flex items-center justify-center text-[var(--brand-ink)] hover:bg-[var(--brand-surface-2)] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <MagneticButton
                  variant="gold"
                  size="md"
                  className="flex-1 min-w-[160px] h-12"
                  onClick={() => {
                    addToCart(product.id, plan, quantity, true);
                    setQuickViewProductId(null);
                    pushToast(`${product.name} added`, `${formatCurrency(monthlyEquivalent)}/mo · Free shipping`, 'success');
                  }}
                >
                  Add to Cart · {formatCurrency(totalCharge)}
                </MagneticButton>

                <button
                  type="button"
                  onClick={() => {
                    toggleWishlist(product.id);
                    pushToast(isSaved ? 'Removed from saved' : 'Saved to your list', product.name);
                  }}
                  aria-label="Save product"
                  className="h-12 w-12 rounded-full border border-[var(--brand-border)] bg-white flex items-center justify-center hover:border-[var(--brand-accent)] cursor-pointer"
                >
                  <Heart
                    className={cn(
                      'w-4 h-4',
                      isSaved ? 'fill-[var(--brand-accent)] text-[var(--brand-accent)]' : 'text-[var(--brand-ink)]'
                    )}
                  />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  addToCart(product.id, plan, quantity, false);
                  setQuickViewProductId(null);
                  navigate('/checkout');
                }}
                className="w-full btn-secondary-wipe h-12 text-sm cursor-pointer"
              >
                <span>Buy Now & Proceed to Checkout</span>
              </button>

              {/* What's Included */}
              <div className="pt-4 border-t border-[var(--brand-border)] grid sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-muted)] mb-3">
                    What&rsquo;s Included
                  </h3>
                  <ul className="space-y-2">
                    {product.whatsIncluded.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-[var(--brand-ink)]">
                        <Check className="w-3.5 h-3.5 text-[var(--brand-accent)] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-muted)] mb-3">
                    Form & Details
                  </h3>
                  <p className="text-xs text-[var(--brand-ink)] font-medium mb-2">{product.dosageForm}</p>
                  <ul className="space-y-1.5 text-xs text-[var(--brand-muted)]">
                    {product.highlights.slice(0, 3).map((h) => (
                      <li key={h}>· {h}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* FAQ Accordion */}
              {product.faqs.length > 0 && (
                <div className="pt-4 border-t border-[var(--brand-border)] space-y-2">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-muted)] mb-2">
                    Common Questions
                  </h3>
                  {product.faqs.map((faq, idx) => (
                    <div key={faq.question} className="border-b border-[var(--brand-border)]/70 last:border-b-0">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                        className="w-full py-3 flex items-center justify-between text-left text-sm font-medium text-[var(--brand-ink)] cursor-pointer"
                      >
                        {faq.question}
                        <ChevronDown
                          className={cn(
                            'w-4 h-4 text-[var(--brand-accent)] transition-transform',
                            openFaq === idx && 'rotate-180'
                          )}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {openFaq === idx && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <p className="pb-3 text-xs text-[var(--brand-muted)] leading-relaxed">
                              {faq.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
