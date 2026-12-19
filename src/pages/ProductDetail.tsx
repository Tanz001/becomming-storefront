import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Heart, ShieldCheck, ShoppingBag } from 'lucide-react';
import { useBrand, useCatalogProducts } from '../store/useTenant';
import { useStore } from '../store/useStore';
import { ProductVial } from '../components/ui/ProductVial';
import { MagneticButton } from '../components/ui/MagneticButton';
import { ProductCard } from '../components/product/ProductCard';
import { formatCurrency, getPlanMonthlyPrice } from '../utils/format';
import type { BillingPlan } from '../types';

export const ProductDetail: React.FC = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const products = useCatalogProducts();
  const branding = useBrand();
  const addToCart = useStore((s) => s.addToCart);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const wishlist = useStore((s) => s.wishlist);
  const pushToast = useStore((s) => s.pushToast);
  const setCartOpen = useStore((s) => s.setCartOpen);
  const [plan, setPlan] = useState<BillingPlan>('monthly');

  const product = useMemo(
    () => products.find((p) => p.slug === slug || p.id === slug) ?? null,
    [products, slug]
  );

  const related = useMemo(
    () => products.filter((p) => p.id !== product?.id && p.category === product?.category).slice(0, 3),
    [products, product]
  );

  if (!product) {
    return (
      <div className="min-h-[70vh] pt-32 px-5 text-center">
        <h1 className="font-display text-4xl">Program not found</h1>
        <p className="mt-3 text-sm text-[var(--brand-muted)]">This product is not on this storefront.</p>
        <Link to="/programs" className="inline-flex mt-6 btn-primary-gold px-6 py-3 text-sm">
          Back to programs
        </Link>
      </div>
    );
  }

  const price = getPlanMonthlyPrice(product.monthlyPrice, plan);
  const saved = wishlist.includes(product.id);

  return (
    <div className="bg-[var(--brand-surface)] pt-28 pb-24 px-5 md:px-8">
      <div className="max-w-[1100px] mx-auto">
        <button
          type="button"
          onClick={() => navigate('/programs')}
          className="inline-flex items-center gap-2 text-sm text-[var(--brand-muted)] hover:text-[var(--brand-ink)] mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> All programs
        </button>
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-[28px] overflow-hidden bg-[var(--brand-surface-2)] border border-[var(--brand-border)] aspect-[4/3]"
          >
            <ProductVial
              variant={product.vialVariant}
              label={(branding?.brandName || 'RX').slice(0, 12).toUpperCase()}
              sublabel={product.accentLabel}
              photoUrl={product.photoUrl}
              alt={product.name}
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5"
          >
            <p className="eyebrow">{product.categoryLabel}</p>
            <h1 className="font-display text-4xl sm:text-5xl leading-tight">{product.name}</h1>
            <p className="text-[var(--brand-muted)] leading-relaxed">{product.description}</p>
            <div className="flex items-end gap-3">
              <div className="text-3xl font-semibold tabular-nums">{formatCurrency(price)}</div>
              <div className="text-sm text-[var(--brand-muted)] pb-1">/ month</div>
            </div>
            <div className="flex gap-2">
              {(['monthly', 'quarterly'] as BillingPlan[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setPlan(id)}
                  className={`px-4 py-2 rounded-full text-sm border ${
                    plan === id
                      ? 'border-[var(--brand-ink)] bg-[var(--brand-ink)] text-white'
                      : 'border-[var(--brand-border)]'
                  }`}
                >
                  {id === 'monthly' ? 'Monthly' : 'Quarterly · save 15%'}
                </button>
              ))}
            </div>
            <ul className="space-y-2 text-sm">
              {product.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 mt-0.5 text-[var(--brand-accent)]" />
                  {h}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 pt-2">
              <MagneticButton
                variant="gold"
                size="lg"
                onClick={() => {
                  addToCart(product.id, plan, 1, true);
                  pushToast(`${product.name} added`, undefined, 'success');
                  setCartOpen(true);
                }}
              >
                <ShoppingBag className="w-4 h-4" /> Add to bag
              </MagneticButton>
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className="inline-flex items-center gap-2 h-12 px-5 rounded-full border border-[var(--brand-border)]"
              >
                <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                {saved ? 'Saved' : 'Save'}
              </button>
            </div>
          </motion.div>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-5">
          {product.howItWorks.map((step, index) => (
            <div key={step} className="rounded-[22px] bg-white border border-[var(--brand-border)] p-6">
              <p className="text-xs font-semibold text-[var(--brand-accent)]">Step {index + 1}</p>
              <p className="mt-3 text-sm leading-relaxed">{step}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid md:grid-cols-2 gap-5">
          <div className="rounded-[22px] bg-white border border-[var(--brand-border)] p-6">
            <h2 className="font-display text-2xl">What’s included</h2>
            <ul className="mt-4 space-y-2 text-sm text-[var(--brand-muted)]">
              {product.whatsIncluded.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-[22px] bg-white border border-[var(--brand-border)] p-6">
            <h2 className="font-display text-2xl">Program questions</h2>
            <div className="mt-4 space-y-4">
              {product.faqs.map((faq) => (
                <div key={faq.question}>
                  <p className="text-sm font-medium">{faq.question}</p>
                  <p className="text-sm text-[var(--brand-muted)] mt-1">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="font-display text-3xl mb-6">More in {product.categoryLabel}</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} plan={plan} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
