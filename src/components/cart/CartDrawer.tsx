import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { useStore } from '../../store/useStore';
import { useCatalogProducts } from '../../store/useTenant';
import { ProductVial } from '../ui/ProductVial';
import { MagneticButton } from '../ui/MagneticButton';
import {
  cn,
  formatCurrency,
  formatCurrencyExact,
  FREE_SHIPPING_THRESHOLD,
} from '../../utils/format';

export const CartDrawer: React.FC = () => {
  const navigate = useNavigate();
  const cartOpen = useStore((s) => s.cartOpen);
  const setCartOpen = useStore((s) => s.setCartOpen);
  const pushToast = useStore((s) => s.pushToast);

  const {
    items,
    itemCount,
    subtotal,
    discount,
    total,
    promoCode,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    updateCartPlan,
    applyPromoCode,
    clearPromoCode,
  } = useCart();

  const [promoInput, setPromoInput] = useState('');
  const [promoMessage, setPromoMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const PRODUCTS = useCatalogProducts();
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const suggested = PRODUCTS.filter(
    (p) => !items.some((item) => item.productId === p.id)
  ).slice(0, 3);

  const handlePromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    setPromoMessage({ ok: res.ok, text: res.message });
    if (res.ok) {
      setPromoInput('');
      pushToast('Promo applied', '10% discount added to your bag.', 'success');
    }
  };

  const handleCheckout = () => {
    setCartOpen(false);
    navigate('/checkout');
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setCartOpen(false)}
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
            aria-label="Shopping bag"
            className="fixed top-0 right-0 bottom-0 z-[85] w-full max-w-[460px] bg-[var(--brand-surface)] border-l border-[var(--brand-border)] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[var(--brand-border)] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[var(--brand-accent)]" />
                <h2 className="font-display text-2xl text-[var(--brand-ink)]">Your Bag</h2>
                <span className="text-xs text-[var(--brand-muted)] tabular-nums">({itemCount})</span>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close bag"
                className="h-10 w-10 rounded-full border border-[var(--brand-border)] flex items-center justify-center text-[var(--brand-ink)] hover:border-[var(--brand-accent)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Free shipping progress */}
            <div className="px-6 py-3.5 bg-[var(--brand-surface-2)] border-b border-[var(--brand-border)]">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="inline-flex items-center gap-1.5 text-[var(--brand-ink)] font-medium">
                  <Truck className="w-3.5 h-3.5 text-[var(--brand-accent)]" />
                  {remainingForFree === 0
                    ? 'Complimentary express shipping unlocked'
                    : `Add ${formatCurrency(remainingForFree)} for free express shipping`}
                </span>
                <span className="text-[var(--brand-muted)] tabular-nums">{Math.round(shippingProgress)}%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-[var(--brand-border)] overflow-hidden">
                <motion.div
                  className="h-full bg-gold-gradient rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${shippingProgress}%` }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {items.length === 0 ? (
                <div className="py-8 text-center space-y-6">
                  <div className="mx-auto h-16 w-16 rounded-full bg-[var(--brand-surface-2)] border border-[var(--brand-border)] flex items-center justify-center text-[var(--brand-accent)]">
                    <ShoppingBag className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="font-display text-2xl text-[var(--brand-ink)]">Your bag is empty</p>
                    <p className="text-sm text-[var(--brand-muted)] mt-1.5">
                      Explore physician-guided programs tailored to your goals.
                    </p>
                  </div>

                  <div className="text-left pt-4 border-t border-[var(--brand-border)] space-y-3">
                    <p className="eyebrow">Suggested for you</p>
                    {suggested.map((prod) => (
                      <div
                        key={prod.id}
                        className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-[var(--brand-border)]"
                      >
                        <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0">
                          <ProductVial
                            variant={prod.vialVariant}
                            photoUrl={prod.photoUrl}
                            alt={prod.name}
                            compact
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-display text-base text-[var(--brand-ink)] truncate">
                            {prod.name}
                          </p>
                          <p className="text-xs text-[var(--brand-muted)] tabular-nums">
                            {formatCurrency(prod.monthlyPrice)}/mo
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            addToCart(prod.id, 'quarterly', 1, false);
                            pushToast(`${prod.name} added`, 'Quarterly plan selected (Save 15%).', 'success');
                          }}
                          className="text-xs font-semibold text-[var(--brand-ink)] bg-[var(--brand-surface-2)] hover:bg-[var(--brand-accent)] px-3 py-1.5 rounded-full transition-colors cursor-pointer shrink-0"
                        >
                          Add
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {items.map((item) => (
                    <motion.div
                      key={`${item.productId}-${item.plan}`}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 40 }}
                      transition={{ duration: 0.25 }}
                      className="rounded-2xl bg-white border border-[var(--brand-border)] p-4 flex gap-3.5"
                    >
                      <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
                        <ProductVial
                          variant={item.product.vialVariant}
                          photoUrl={item.product.photoUrl}
                          sublabel={item.product.accentLabel}
                          alt={item.product.name}
                          compact
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.16em] text-[var(--brand-accent)] font-semibold">
                              {item.product.categoryLabel}
                            </p>
                            <h3 className="font-display text-lg text-[var(--brand-ink)] leading-snug">
                              {item.product.name}
                            </h3>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.productId, item.plan)}
                            aria-label={`Remove ${item.product.name}`}
                            className="text-[var(--brand-muted)] hover:text-[#FF5C6C] transition-colors cursor-pointer p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Plan toggle */}
                        <div className="mt-2.5 flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => updateCartPlan(item.productId, item.plan, 'monthly')}
                            className={cn(
                              'px-2.5 py-1 rounded-full text-[10px] font-semibold transition-colors cursor-pointer',
                              item.plan === 'monthly'
                                ? 'bg-[var(--brand-ink)] text-[var(--brand-surface)]'
                                : 'bg-[var(--brand-surface-2)] text-[var(--brand-muted)]'
                            )}
                          >
                            Monthly
                          </button>
                          <button
                            type="button"
                            onClick={() => updateCartPlan(item.productId, item.plan, 'quarterly')}
                            className={cn(
                              'px-2.5 py-1 rounded-full text-[10px] font-semibold transition-colors cursor-pointer',
                              item.plan === 'quarterly'
                                ? 'bg-gold-gradient text-[var(--brand-ink)]'
                                : 'bg-[var(--brand-surface-2)] text-[var(--brand-muted)]'
                            )}
                          >
                            Quarterly -15%
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center rounded-full border border-[var(--brand-border)] h-8 px-1">
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQuantity(item.productId, item.plan, item.quantity - 1)
                              }
                              aria-label="Decrease quantity"
                              className="h-6 w-6 rounded-full flex items-center justify-center hover:bg-[var(--brand-surface-2)] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-6 text-center text-xs font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQuantity(item.productId, item.plan, item.quantity + 1)
                              }
                              aria-label="Increase quantity"
                              className="h-6 w-6 rounded-full flex items-center justify-center hover:bg-[var(--brand-surface-2)] cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <div className="text-right">
                            <p className="font-display text-lg text-[var(--brand-ink)] leading-none tabular-nums">
                              {formatCurrency(item.lineTotal)}
                            </p>
                            <p className="text-[10px] text-[var(--brand-muted)] mt-0.5 tabular-nums">
                              {formatCurrency(item.unitMonthly)}/mo
                              {item.plan === 'quarterly' ? ' · 3-mo supply' : ''}
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Summary Footer */}
            {items.length > 0 && (
              <div className="border-t border-[var(--brand-border)] bg-white px-6 py-5 space-y-4">
                {/* Promo Code */}
                <form onSubmit={handlePromo} className="space-y-1.5">
                  {promoCode ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex items-center justify-between rounded-[12px] bg-[#3DDC97]/12 border border-[#3DDC97]/40 px-3 py-2 text-xs"
                    >
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--brand-ink)]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#3DDC97]" />
                        {promoCode} applied (-10%)
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          clearPromoCode();
                          setPromoMessage(null);
                        }}
                        className="text-[var(--brand-muted)] hover:text-[var(--brand-ink)] cursor-pointer"
                      >
                        Remove
                      </button>
                    </motion.div>
                  ) : (
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Tag className="w-3.5 h-3.5 text-[var(--brand-accent)] absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value)}
                          placeholder="Promo code (try BECOME10)"
                          className="w-full h-10 rounded-[12px] border border-[var(--brand-border)] bg-[var(--brand-surface)] pl-8 pr-3 text-xs text-[var(--brand-ink)] focus:border-[var(--brand-accent)] focus:outline-none"
                        />
                      </div>
                      <button
                        type="submit"
                        className="px-4 h-10 rounded-[12px] border border-[var(--brand-ink)] text-xs font-semibold text-[var(--brand-ink)] hover:bg-[var(--brand-ink)] hover:text-[var(--brand-surface)] transition-colors cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                  )}
                  {promoMessage && !promoCode && (
                    <p
                      className={cn(
                        'text-[11px]',
                        promoMessage.ok ? 'text-[#3DDC97]' : 'text-[#FF5C6C]'
                      )}
                    >
                      {promoMessage.text}
                    </p>
                  )}
                </form>

                {/* Totals */}
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[var(--brand-muted)]">
                    <span>Subtotal</span>
                    <span className="tabular-nums text-[var(--brand-ink)]">{formatCurrencyExact(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-[var(--brand-ink)]">
                      <span>Discount ({promoCode})</span>
                      <span className="tabular-nums text-[var(--brand-accent-deep)]">-{formatCurrencyExact(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[var(--brand-muted)]">
                    <span>Express shipping</span>
                    <span className="text-[var(--brand-ink)] font-medium">Free</span>
                  </div>
                  <div className="pt-2.5 mt-1 border-t border-[var(--brand-border)] flex justify-between items-baseline">
                    <span className="font-semibold text-[var(--brand-ink)]">Total</span>
                    <span className="font-display text-2xl text-[var(--brand-ink)] tabular-nums">
                      {formatCurrencyExact(total)}
                    </span>
                  </div>
                </div>

                <MagneticButton
                  variant="gold"
                  size="lg"
                  className="w-full h-13"
                  onClick={handleCheckout}
                >
                  Proceed to Checkout
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
                <p className="text-[11px] text-center text-[var(--brand-muted)]">
                  Online consultation review happens before any Rx ships.
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
