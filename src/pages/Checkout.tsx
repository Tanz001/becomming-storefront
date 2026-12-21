import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Lock,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { useStore } from '../store/useStore';
import { useTenant } from '../store/useTenant';
import { US_STATES } from '../data/catalog';
import { ProductVial } from '../components/ui/ProductVial';
import { MagneticButton } from '../components/ui/MagneticButton';
import { PayPalCheckoutButtons } from '../components/checkout/PayPalCheckoutButtons';
import { cn, formatCurrency, formatCurrencyExact } from '../utils/format';
import type { CapturedOrder } from '../api/checkout';
import { fetchPatientSession, patientAccountUrl, type PatientSession } from '../api/patientAuth';

const STEPS = ['Contact & Shipping', 'Clinical Review', 'Pay with PayPal'];

export const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const { items, subtotal, discount, total, promoCode, clearCart } = useCart();
  const setLastOrder = useStore((s) => s.setLastOrder);
  const pushToast = useStore((s) => s.pushToast);
  const affiliateId = useTenant((s) => s.affiliateId);
  const brandName = useTenant((s) => s.branding?.brandName);

  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [apt, setApt] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('California');
  const [zip, setZip] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [patient, setPatient] = useState<PatientSession | null>(null);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const session = await fetchPatientSession();
      if (cancelled) return;
      setPatient(session);
      if (session) {
        setFirstName(session.firstName || '');
        setLastName(session.lastName || '');
        setEmail(session.email || '');
        setPhone(session.phone || '');
        setAddress(session.shippingAddress || '');
        setApt(session.shippingApt || '');
        setCity(session.shippingCity || '');
        if (session.shippingState) setStateName(session.shippingState);
        setZip(session.shippingZip || '');
      }
      setAuthReady(true);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!authReady) {
    return (
      <div className="min-h-[75vh] pt-32 pb-20 px-5 flex items-center justify-center text-sm text-[var(--brand-muted)]">
        Checking your account…
      </div>
    );
  }

  if (!patient) {
    return (
      <div className="min-h-[75vh] pt-32 pb-20 px-5 flex flex-col items-center justify-center text-center bg-[var(--brand-surface)]">
        <div className="max-w-md space-y-5">
          <p className="eyebrow">Checkout</p>
          <h1 className="font-display text-4xl text-[var(--brand-ink)]">Create an account to buy.</h1>
          <p className="text-sm text-[var(--brand-muted)]">
            Sign up on the main Becoming site. We save that you came from this storefront so the partner commission is kept.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={patientAccountUrl('signup', '/checkout')} className="inline-flex btn-primary-gold px-7 py-3.5 text-sm">
              Sign up
            </a>
            <a href={patientAccountUrl('login', '/checkout')} className="inline-flex px-7 py-3.5 text-sm border border-[var(--brand-border)] rounded-full">
              Sign in
            </a>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0 && !submitting) {
    return (
      <div className="min-h-[75vh] pt-32 pb-20 px-5 flex flex-col items-center justify-center text-center bg-[var(--brand-surface)]">
        <div className="max-w-md space-y-5">
          <p className="eyebrow">Checkout</p>
          <h1 className="font-display text-4xl text-[var(--brand-ink)]">Your bag is empty.</h1>
          <p className="text-sm text-[var(--brand-muted)]">
            Add a wellness program to your bag before continuing to checkout.
          </p>
          <Link to="/" className="inline-flex btn-primary-gold px-7 py-3.5 text-sm">
            Explore Programs
          </Link>
        </div>
      </div>
    );
  }

  const customer = {
    firstName,
    lastName,
    email,
    phone,
    address,
    apt,
    city,
    state: stateName,
    zip,
  };

  const validateStep = (s: number): boolean => {
    const next: Record<string, string> = {};
    if (s === 0) {
      if (!firstName.trim()) next.firstName = 'Required';
      if (!lastName.trim()) next.lastName = 'Required';
      if (!email.trim() || !email.includes('@')) next.email = 'Enter a valid email';
      if (!phone.trim() || phone.replace(/\D/g, '').length < 7) next.phone = 'Enter a valid phone number';
      if (!address.trim()) next.address = 'Required';
      if (!city.trim()) next.city = 'Required';
      if (!zip.trim() || zip.replace(/\D/g, '').length < 5) next.zip = '5-digit ZIP required';
    } else if (s === 1) {
      if (!consent) next.consent = 'Please acknowledge the licensed provider review process to continue.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((s) => Math.min(2, s + 1));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePaid = (captured: CapturedOrder) => {
    setSubmitting(true);
    const record = {
      orderNumber: captured.orderNumber,
      createdAt: new Date(captured.paidAt || captured.createdAt || Date.now()).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      items: items.map((item) => ({
        productId: item.productId,
        name: item.product.name,
        categoryLabel: item.product.categoryLabel,
        plan: item.plan,
        quantity: item.quantity,
        unitPrice: item.unitCharge,
        vialVariant: item.product.vialVariant,
        photoUrl: item.product.photoUrl,
      })),
      subtotal: captured.subtotal,
      discount: captured.discount,
      shipping: captured.shipping,
      total: captured.total,
      promoCode: captured.promoCode,
      customer: {
        firstName,
        lastName,
        email,
        phone,
        address,
        apt,
        city,
        state: stateName,
        zip,
      },
      paymentLast4: 'PayPal',
      paymentMethod: 'paypal' as const,
      paypalOrderId: captured.paypalOrderId,
      affiliateId,
      brandName,
    };

    setLastOrder(record);
    clearCart();
    pushToast('Payment received', `Order #${captured.orderNumber}`, 'success');
    navigate('/confirmation');
  };

  const inputClass = (field: string) =>
    cn(
      'w-full h-12 rounded-[14px] bg-white border px-4 text-sm text-[var(--brand-ink)] placeholder:text-[var(--brand-muted)]/55 focus:outline-none transition-colors',
      errors[field]
        ? 'border-[#FF5C6C] focus:border-[#FF5C6C]'
        : 'border-[var(--brand-border)] focus:border-[var(--brand-accent)]'
    );

  return (
    <div className="min-h-screen bg-[var(--brand-surface)] pt-28 pb-24">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs text-[var(--brand-muted)] hover:text-[var(--brand-ink)] mb-3"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Programs
            </Link>
            <h1 className="font-display text-4xl sm:text-5xl text-[var(--brand-ink)]">Checkout</h1>
          </div>
          <p className="inline-flex items-center gap-2 text-xs text-[var(--brand-muted)]">
            <Lock className="w-3.5 h-3.5 text-[var(--brand-accent)]" />
            Pay securely with PayPal. Your order is created after payment.
          </p>
        </div>

        <div className="mb-10 overflow-x-auto pb-2">
          <ol className="flex items-center gap-3 min-w-max">
            {STEPS.map((label, idx) => {
              const done = idx < step;
              const current = idx === step;
              return (
                <li key={label} className="flex items-center gap-3">
                  <button
                    type="button"
                    disabled={idx > step}
                    onClick={() => idx < step && setStep(idx)}
                    className={cn(
                      'inline-flex items-center gap-2.5 text-xs font-medium transition-colors',
                      current ? 'text-[var(--brand-ink)]' : done ? 'text-[var(--brand-accent-deep)] cursor-pointer' : 'text-[var(--brand-muted)]/60'
                    )}
                  >
                    <span
                      className={cn(
                        'h-7 w-7 rounded-full flex items-center justify-center text-[11px] font-semibold tabular-nums transition-all',
                        done
                          ? 'bg-gold-gradient text-[var(--brand-ink)]'
                          : current
                            ? 'bg-[var(--brand-ink)] text-[var(--brand-surface)]'
                            : 'bg-[var(--brand-surface-2)] text-[var(--brand-muted)] border border-[var(--brand-border)]'
                      )}
                    >
                      {done ? <Check className="w-3.5 h-3.5 stroke-[2.5]" /> : idx + 1}
                    </span>
                    <span className="whitespace-nowrap">{label}</span>
                  </button>
                  {idx < STEPS.length - 1 && (
                    <span className="h-[1px] w-8 sm:w-12 bg-[var(--brand-border)]" aria-hidden="true" />
                  )}
                </li>
              );
            })}
          </ol>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 rounded-[24px] bg-white border border-[var(--brand-border)] p-6 sm:p-10 shadow-[0_12px_36px_rgba(15,15,18,0.03)]">
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div
                  key="step-0"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-5"
                >
                  <div>
                    <p className="eyebrow">Step 01</p>
                    <h2 className="font-display text-2xl sm:text-3xl text-[var(--brand-ink)] mt-1">
                      Contact &amp; Shipping Address
                    </h2>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[var(--brand-muted)] mb-1.5">
                        First name *
                      </label>
                      <input
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="Clara"
                        className={inputClass('firstName')}
                      />
                      {errors.firstName && <p className="text-[11px] text-[#FF5C6C] mt-1">{errors.firstName}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[var(--brand-muted)] mb-1.5">
                        Last name *
                      </label>
                      <input
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Bennett"
                        className={inputClass('lastName')}
                      />
                      {errors.lastName && <p className="text-[11px] text-[#FF5C6C] mt-1">{errors.lastName}</p>}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[var(--brand-muted)] mb-1.5">
                        Email address *
                      </label>
                      <input
                        type="email"
                        value={email}
                        readOnly
                        placeholder="clara@example.com"
                        className={inputClass('email')}
                      />
                      {errors.email && <p className="text-[11px] text-[#FF5C6C] mt-1">{errors.email}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[var(--brand-muted)] mb-1.5">
                        Phone number *
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(555) 234-5678"
                        className={inputClass('phone')}
                      />
                      {errors.phone && <p className="text-[11px] text-[#FF5C6C] mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[var(--brand-muted)] mb-1.5">
                      Street address *
                    </label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="412 Maplewood Terrace"
                      className={inputClass('address')}
                    />
                    {errors.address && <p className="text-[11px] text-[#FF5C6C] mt-1">{errors.address}</p>}
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[var(--brand-muted)] mb-1.5">
                        Apt, suite, unit (optional)
                      </label>
                      <input
                        type="text"
                        value={apt}
                        onChange={(e) => setApt(e.target.value)}
                        placeholder="Suite 4B"
                        className={inputClass('apt')}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[var(--brand-muted)] mb-1.5">
                        City *
                      </label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="San Francisco"
                        className={inputClass('city')}
                      />
                      {errors.city && <p className="text-[11px] text-[#FF5C6C] mt-1">{errors.city}</p>}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[var(--brand-muted)] mb-1.5">
                        State *
                      </label>
                      <select
                        value={stateName}
                        onChange={(e) => setStateName(e.target.value)}
                        className={inputClass('state')}
                      >
                        {US_STATES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[var(--brand-muted)] mb-1.5">
                        ZIP code *
                      </label>
                      <input
                        type="text"
                        value={zip}
                        onChange={(e) => setZip(e.target.value.replace(/\D/g, '').slice(0, 5))}
                        placeholder="94107"
                        className={inputClass('zip')}
                      />
                      {errors.zip && <p className="text-[11px] text-[#FF5C6C] mt-1">{errors.zip}</p>}
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div>
                    <p className="eyebrow">Step 02</p>
                    <h2 className="font-display text-2xl sm:text-3xl text-[var(--brand-ink)] mt-1">
                      Online Provider Review Notice
                    </h2>
                  </div>

                  <div className="rounded-2xl bg-[var(--brand-surface-2)] border border-[var(--brand-border)] p-6 space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="h-10 w-10 rounded-full bg-white border border-[var(--brand-border)] flex items-center justify-center text-[var(--brand-accent-deep)]">
                        <Stethoscope className="w-5 h-5" />
                      </span>
                      <div>
                        <p className="font-semibold text-sm text-[var(--brand-ink)]">
                          Reviewed before anything ships
                        </p>
                        <p className="text-xs text-[var(--brand-muted)]">
                          Licensed U.S. physician evaluation included free
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-[var(--brand-muted)] leading-relaxed">
                      After completing this order, a board-certified, state-licensed clinician in <strong>{stateName}</strong> will carefully evaluate your online health questionnaire. Prescription medications are prescribed only if clinically appropriate. If a clinician determines a program is not the right fit, your payment is fully refunded.
                    </p>
                  </div>

                  <label className="flex items-start gap-3 p-4 rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface)] cursor-pointer hover:border-[var(--brand-accent)] transition-colors">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-1 h-4 w-4 accent-[var(--brand-accent)] rounded"
                    />
                    <span className="text-xs sm:text-sm text-[var(--brand-ink)] leading-relaxed">
                      I understand that prescription programs require approval by a licensed provider after reviewing my health history, and that results vary by individual.
                    </span>
                  </label>
                  {errors.consent && <p className="text-xs text-[#FF5C6C]">{errors.consent}</p>}
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div>
                    <p className="eyebrow">Step 03</p>
                    <h2 className="font-display text-2xl sm:text-3xl text-[var(--brand-ink)] mt-1">
                      Review &amp; pay with PayPal
                    </h2>
                    <p className="text-xs text-[var(--brand-muted)] mt-1.5">
                      PayPal will charge {formatCurrencyExact(total)}. The Becoming order is created only after payment succeeds.
                    </p>
                  </div>

                  <div className="divide-y divide-[var(--brand-border)] border-y border-[var(--brand-border)]">
                    <div className="py-4 flex justify-between gap-4 text-sm">
                      <div>
                        <p className="text-xs uppercase tracking-[0.14em] text-[var(--brand-muted)] mb-1">
                          Shipping To
                        </p>
                        <p className="font-medium text-[var(--brand-ink)]">
                          {firstName} {lastName}
                        </p>
                        <p className="text-[var(--brand-muted)]">
                          {address}{apt ? `, ${apt}` : ''}, {city}, {stateName} {zip}
                        </p>
                        <p className="text-[var(--brand-muted)]">{email} · {phone}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setStep(0)}
                        className="text-xs font-semibold text-[var(--brand-accent-deep)] self-start cursor-pointer"
                      >
                        Edit
                      </button>
                    </div>

                    <div className="py-4 flex items-center gap-2.5 text-xs text-[var(--brand-ink)]">
                      <ShieldCheck className="w-4 h-4 text-[var(--brand-accent)]" />
                      <span>Licensed provider consultation consent confirmed.</span>
                    </div>
                  </div>

                  {errors.paypal && <p className="text-xs text-[#FF5C6C]">{errors.paypal}</p>}

                  <PayPalCheckoutButtons
                    items={items.map((item) => ({
                      productId: item.productId,
                      plan: item.plan,
                      quantity: item.quantity,
                    }))}
                    customer={customer}
                    promoCode={promoCode}
                    disabled={submitting}
                    onPaid={handlePaid}
                    onError={(message) => setErrors({ paypal: message })}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-8 pt-6 border-t border-[var(--brand-border)] flex items-center justify-between gap-4">
              {step > 0 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => s - 1)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--brand-muted)] hover:text-[var(--brand-ink)] cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>
              ) : (
                <span />
              )}

              {step < 2 ? (
                <MagneticButton variant="gold" size="lg" onClick={handleNext}>
                  Continue
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
              ) : (
                <p className="text-xs text-[var(--brand-muted)]">Use the PayPal button to complete payment.</p>
              )}
            </div>
          </div>

          <aside className="lg:col-span-5 rounded-[24px] bg-[var(--brand-surface-2)] border border-[var(--brand-border)] p-6 sm:p-8 lg:sticky lg:top-28 space-y-6">
            <h2 className="font-display text-2xl text-[var(--brand-ink)]">Order Summary</h2>

            <div className="space-y-4 max-h-[340px] overflow-y-auto pr-1">
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.plan}`}
                  className="flex items-center gap-3.5"
                >
                  <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-[var(--brand-border)]">
                    <ProductVial
                      variant={item.product.vialVariant}
                      photoUrl={item.product.photoUrl}
                      alt={item.product.name}
                      compact
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-display text-base text-[var(--brand-ink)] truncate">
                      {item.product.name}
                    </p>
                    <p className="text-xs text-[var(--brand-muted)]">
                      {item.plan === 'quarterly' ? 'Quarterly (-15%)' : 'Monthly'} · Qty {item.quantity}
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-[var(--brand-ink)] tabular-nums">
                    {formatCurrency(item.lineTotal)}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-5 border-t border-[var(--brand-border)] space-y-2 text-sm">
              <div className="flex justify-between text-[var(--brand-muted)]">
                <span>Subtotal</span>
                <span className="text-[var(--brand-ink)] tabular-nums">{formatCurrencyExact(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[var(--brand-ink)]">
                  <span>Promo ({promoCode})</span>
                  <span className="text-[var(--brand-accent-deep)] tabular-nums">-{formatCurrencyExact(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[var(--brand-muted)]">
                <span>Online consultation</span>
                <span className="text-[var(--brand-ink)] font-medium">Included</span>
              </div>
              <div className="flex justify-between text-[var(--brand-muted)]">
                <span>Discreet shipping</span>
                <span className="text-[var(--brand-ink)] font-medium">Free</span>
              </div>
              <div className="pt-3 mt-2 border-t border-[var(--brand-border)] flex justify-between items-baseline">
                <span className="font-semibold text-[var(--brand-ink)]">Total</span>
                <span className="font-display text-3xl text-[var(--brand-ink)] tabular-nums">
                  {formatCurrencyExact(total)}
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
