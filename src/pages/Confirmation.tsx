import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, ClipboardCheck, PackageCheck, Stethoscope } from 'lucide-react';
import { useStore } from '../store/useStore';
import { formatCurrencyExact } from '../utils/format';
import { ProductVial } from '../components/ui/ProductVial';
import { useBrand } from '../store/useTenant';

const TIMELINE = [
  {
    icon: ClipboardCheck,
    title: 'Order received',
    description: 'Your intake summary and preferences are safely queued.',
    status: 'Complete',
  },
  {
    icon: Stethoscope,
    title: 'Licensed provider review',
    description: 'A U.S. clinician reviews eligibility within 24 hours.',
    status: 'Up next',
  },
  {
    icon: PackageCheck,
    title: 'Discreet express delivery',
    description: 'If approved, your pharmacy ships in unmarked packaging.',
    status: 'Estimated 48h',
  },
];

export const Confirmation: React.FC = () => {
  const order = useStore((s) => s.lastOrder);
  const setAccountOpen = useStore((s) => s.setAccountOpen);
  const brandName = useBrand()?.brandName;

  return (
    <div className="min-h-screen bg-[var(--brand-surface)] pt-28 pb-24 px-5 md:px-8">
      <div className="max-w-[780px] mx-auto">
        <div className="rounded-[28px] bg-white border border-[var(--brand-border)] p-8 sm:p-12 shadow-[0_20px_60px_rgba(15,15,18,0.05)] text-center">
          {/* Animated Gold Check */}
          <motion.div
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 220, damping: 18 }}
            className="mx-auto h-20 w-20 rounded-full bg-gold-gradient flex items-center justify-center shadow-[0_14px_40px_rgba(212,162,76,0.38)] mb-6"
          >
            <Check className="w-10 h-10 text-[var(--brand-ink)] stroke-[2.5]" />
          </motion.div>

          <p className="eyebrow">{order?.brandName || brandName || 'Order'} · Confirmed</p>
          <h1 className="font-display text-4xl sm:text-5xl text-[var(--brand-ink)] mt-2 leading-tight">
            Your journey has begun.
          </h1>
          <p className="text-sm sm:text-base text-[var(--brand-muted)] mt-3 max-w-lg mx-auto leading-relaxed">
            {order
              ? `Thank you, ${order.customer.firstName}. We have sent your confirmation and next steps to ${order.customer.email}.`
              : 'Your wellness order confirmation is ready for provider review.'}
          </p>

          {order && (
            <div className="mt-6 inline-flex items-center gap-3 rounded-full bg-[var(--brand-surface-2)] border border-[var(--brand-border)] px-5 py-2 text-xs text-[var(--brand-ink)] tabular-nums">
              <span>Order #{order.orderNumber}</span>
              <span className="text-[var(--brand-accent)]">·</span>
              <span>{order.createdAt}</span>
            </div>
          )}

          {/* What Happens Next Timeline */}
          <div className="mt-12 pt-10 border-t border-[var(--brand-border)] text-left">
            <h2 className="font-display text-2xl text-[var(--brand-ink)] mb-6 text-center">
              What happens next
            </h2>
            <div className="grid sm:grid-cols-3 gap-5">
              {TIMELINE.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-[var(--brand-surface)] border border-[var(--brand-border)] p-5 space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="h-9 w-9 rounded-xl bg-white border border-[var(--brand-border)] flex items-center justify-center text-[var(--brand-accent-deep)]">
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.14em] text-[var(--brand-accent)] font-semibold tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="font-display text-lg text-[var(--brand-ink)]">{item.title}</h3>
                    <p className="text-xs text-[var(--brand-muted)] leading-relaxed">{item.description}</p>
                    <p className="text-[11px] font-medium text-[var(--brand-ink)] pt-1">{item.status}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Order Details */}
          {order && (
            <div className="mt-10 pt-8 border-t border-[var(--brand-border)] text-left space-y-4">
              <div className="space-y-3">
                {order.items.map((item) => (
                  <div
                    key={`${item.productId}-${item.plan}`}
                    className="flex items-center gap-4"
                  >
                    <div className="w-14 h-14 rounded-xl overflow-hidden border border-[var(--brand-border)] shrink-0">
                      <ProductVial
                        variant={item.vialVariant}
                        photoUrl={item.photoUrl}
                        alt={item.name}
                        compact
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-display text-base text-[var(--brand-ink)] truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-[var(--brand-muted)]">
                        {item.plan === 'quarterly' ? 'Quarterly plan' : 'Monthly plan'} · Qty {item.quantity}
                      </p>
                    </div>
                    <p className="text-sm font-semibold text-[var(--brand-ink)] tabular-nums">
                      {formatCurrencyExact(item.unitPrice * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>
              <div className="pt-4 border-t border-[var(--brand-border)] flex items-center justify-between">
                <span className="text-sm font-medium text-[var(--brand-muted)]">
                  Total paid {order.paymentMethod === 'paypal' || order.paymentLast4 === 'PayPal' ? 'with PayPal' : `(card ···· ${order.paymentLast4})`}
                </span>
                <span className="font-display text-2xl text-[var(--brand-ink)] tabular-nums">
                  {formatCurrencyExact(order.total)}
                </span>
              </div>
            </div>
          )}

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setAccountOpen(true)}
              className="btn-primary-gold px-8 py-4 text-sm inline-flex items-center gap-2 cursor-pointer"
            >
              Continue to Patient Portal
              <ArrowRight className="w-4 h-4" />
            </button>
            <Link
              to="/"
              className="btn-secondary-wipe px-7 py-4 text-sm inline-flex items-center"
            >
              <span>Return Home</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
