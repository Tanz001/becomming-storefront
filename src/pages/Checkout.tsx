import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CreditCard,
  Lock,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { useStore } from '../store/useStore';
import { US_STATES } from '../data/catalog';
import { ProductVial } from '../components/ui/ProductVial';
import { MagneticButton } from '../components/ui/MagneticButton';
import {
  cn,
  formatCardNumber,
  formatCurrency,
  formatCurrencyExact,
  formatExpiry,
  generateOrderNumber,
} from '../utils/format';

const STEPS = [
  'Contact & Shipping',
  'Clinical Review',
  'Payment',
  'Review & Place Order',
];

export const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const { items, subtotal, discount, total, promoCode, clearCart } = useCart();
  const setLastOrder = useStore((s) => s.setLastOrder);
  const pushToast = useStore((s) => s.pushToast);

  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  // Step 1: Contact & shipping
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [apt, setApt] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('California');
  const [zip, setZip] = useState('');

  // Step 2: Consultation notice
  const [consent, setConsent] = useState(false);

  // Step 3: Mock payment
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});

  if (items.length === 0 && !submitting) {
    return (
      <div className="min-h-[75vh] pt-32 pb-20 px-5 flex flex-col items-center justify-center text-center bg-[#FAF7F0]">
        <div className="max-w-md space-y-5">
          <p className="eyebrow">Checkout</p>
          <h1 className="font-display text-4xl text-[#1A1A1F]">Your bag is empty.</h1>
          <p className="text-sm text-[#6B6872]">
            Add a wellness program to your bag before continuing to checkout.
          </p>
          <Link to="/" className="inline-flex btn-primary-gold px-7 py-3.5 text-sm">
            Explore Programs
          </Link>
        </div>
      </div>
    );
  }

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
    } else if (s === 2) {
      if (!cardName.trim()) next.cardName = 'Name on card required';
      if (cardNumber.replace(/\D/g, '').length < 15) next.cardNumber = 'Enter a valid demo card number (16 digits)';
      if (!/^\d{2}\/\d{2}$/.test(expiry)) next.expiry = 'Use MM/YY';
      if (cvc.replace(/\D/g, '').length < 3) next.cvc = '3–4 digits';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((s) => Math.min(3, s + 1));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePlaceOrder = () => {
    setSubmitting(true);
    const orderNumber = generateOrderNumber();
    const digits = cardNumber.replace(/\D/g, '');
    const record = {
      orderNumber,
      createdAt: new Date().toLocaleDateString('en-US', {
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
      subtotal,
      discount,
      shipping: 0,
      total,
      promoCode,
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
      paymentLast4: digits.slice(-4) || '4242',
    };

    window.setTimeout(() => {
      setLastOrder(record);
      clearCart();
      pushToast('Order received', `Confirmation #${orderNumber}`, 'success');
      navigate('/confirmation');
    }, 650);
  };

  const inputClass = (field: string) =>
    cn(
      'w-full h-12 rounded-[14px] bg-white border px-4 text-sm text-[#1A1A1F] placeholder:text-[#6B6872]/55 focus:outline-none transition-colors',
      errors[field]
        ? 'border-[#FF5C6C] focus:border-[#FF5C6C]'
        : 'border-[#E6DFCF] focus:border-[#D4A24C]'
    );

  return (
    <div className="min-h-screen bg-[#FAF7F0] pt-28 pb-24">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs text-[#6B6872] hover:text-[#1A1A1F] mb-3"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Programs
            </Link>
            <h1 className="font-display text-4xl sm:text-5xl text-[#1A1A1F]">Checkout</h1>
          </div>
          <p className="inline-flex items-center gap-2 text-xs text-[#6B6872]">
            <Lock className="w-3.5 h-3.5 text-[#D4A24C]" />
            Mock demo checkout — no real card is charged
          </p>
        </div>

        {/* Stepper */}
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
                      current ? 'text-[#1A1A1F]' : done ? 'text-[#B8741A] cursor-pointer' : 'text-[#6B6872]/60'
                    )}
                  >
                    <span
                      className={cn(
                        'h-7 w-7 rounded-full flex items-center justify-center text-[11px] font-semibold tabular-nums transition-all',
                        done
                          ? 'bg-gold-gradient text-[#1A1A1F]'
                          : current
                            ? 'bg-[#1A1A1F] text-[#FAF7F0]'
                            : 'bg-[#F3EEE2] text-[#6B6872] border border-[#E6DFCF]'
                      )}
                    >
                      {done ? <Check className="w-3.5 h-3.5 stroke-[2.5]" /> : idx + 1}
                    </span>
                    <span className="whitespace-nowrap">{label}</span>
                  </button>
                  {idx < STEPS.length - 1 && (
                    <span className="h-[1px] w-8 sm:w-12 bg-[#E6DFCF]" aria-hidden="true" />
                  )}
                </li>
              );
            })}
          </ol>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Form Step */}
          <div className="lg:col-span-7 rounded-[24px] bg-white border border-[#E6DFCF] p-6 sm:p-10 shadow-[0_12px_36px_rgba(15,15,18,0.03)]">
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
                    <h2 className="font-display text-2xl sm:text-3xl text-[#1A1A1F] mt-1">
                      Contact &amp; Shipping Address
                    </h2>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#6B6872] mb-1.5">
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
                      <label className="block text-xs font-medium text-[#6B6872] mb-1.5">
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
                      <label className="block text-xs font-medium text-[#6B6872] mb-1.5">
                        Email address *
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="clara@example.com"
                        className={inputClass('email')}
                      />
                      {errors.email && <p className="text-[11px] text-[#FF5C6C] mt-1">{errors.email}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#6B6872] mb-1.5">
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
                    <label className="block text-xs font-medium text-[#6B6872] mb-1.5">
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
                      <label className="block text-xs font-medium text-[#6B6872] mb-1.5">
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
                      <label className="block text-xs font-medium text-[#6B6872] mb-1.5">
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
                      <label className="block text-xs font-medium text-[#6B6872] mb-1.5">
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
                      <label className="block text-xs font-medium text-[#6B6872] mb-1.5">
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
                    <h2 className="font-display text-2xl sm:text-3xl text-[#1A1A1F] mt-1">
                      Online Provider Review Notice
                    </h2>
                  </div>

                  <div className="rounded-2xl bg-[#F3EEE2] border border-[#E6DFCF] p-6 space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="h-10 w-10 rounded-full bg-white border border-[#E6DFCF] flex items-center justify-center text-[#B8741A]">
                        <Stethoscope className="w-5 h-5" />
                      </span>
                      <div>
                        <p className="font-semibold text-sm text-[#1A1A1F]">
                          Reviewed before anything ships
                        </p>
                        <p className="text-xs text-[#6B6872]">
                          Licensed U.S. physician evaluation included free
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-[#6B6872] leading-relaxed">
                      After completing this order, a board-certified, state-licensed clinician in <strong>{stateName}</strong> will carefully evaluate your online health questionnaire. Prescription medications are prescribed only if clinically appropriate. If a clinician determines a program is not the right fit, your payment is fully refunded.
                    </p>
                  </div>

                  <label className="flex items-start gap-3 p-4 rounded-2xl border border-[#E6DFCF] bg-[#FAF7F0] cursor-pointer hover:border-[#D4A24C] transition-colors">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-1 h-4 w-4 accent-[#D4A24C] rounded"
                    />
                    <span className="text-xs sm:text-sm text-[#1A1A1F] leading-relaxed">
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
                  className="space-y-5"
                >
                  <div>
                    <p className="eyebrow">Step 03</p>
                    <h2 className="font-display text-2xl sm:text-3xl text-[#1A1A1F] mt-1">
                      Payment Details
                    </h2>
                    <p className="text-xs text-[#6B6872] mt-1.5">
                      This is a simulated checkout experience. Enter any 16-digit test number — no real payment is processed.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#6B6872] mb-1.5">
                      Name on card *
                    </label>
                    <input
                      type="text"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      placeholder={`${firstName || 'Clara'} ${lastName || 'Bennett'}`}
                      className={inputClass('cardName')}
                    />
                    {errors.cardName && <p className="text-[11px] text-[#FF5C6C] mt-1">{errors.cardName}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#6B6872] mb-1.5">
                      Card number *
                    </label>
                    <div className="relative">
                      <CreditCard className="w-4 h-4 text-[#D4A24C] absolute left-4 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        inputMode="numeric"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                        placeholder="4242 4242 4242 4242"
                        className={cn(inputClass('cardNumber'), 'pl-11 tabular-nums')}
                      />
                    </div>
                    {errors.cardNumber && <p className="text-[11px] text-[#FF5C6C] mt-1">{errors.cardNumber}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#6B6872] mb-1.5">
                        Expiry (MM/YY) *
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        value={expiry}
                        onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                        placeholder="08/29"
                        className={cn(inputClass('expiry'), 'tabular-nums')}
                      />
                      {errors.expiry && <p className="text-[11px] text-[#FF5C6C] mt-1">{errors.expiry}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#6B6872] mb-1.5">
                        Security code *
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        value={cvc}
                        onChange={(e) => setCvc(e.target.value.replace(/\D/g, '').slice(0, 4))}
                        placeholder="123"
                        className={cn(inputClass('cvc'), 'tabular-nums')}
                      />
                      {errors.cvc && <p className="text-[11px] text-[#FF5C6C] mt-1">{errors.cvc}</p>}
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div>
                    <p className="eyebrow">Step 04</p>
                    <h2 className="font-display text-2xl sm:text-3xl text-[#1A1A1F] mt-1">
                      Review &amp; Place Order
                    </h2>
                  </div>

                  <div className="divide-y divide-[#E6DFCF] border-y border-[#E6DFCF]">
                    <div className="py-4 flex justify-between gap-4 text-sm">
                      <div>
                        <p className="text-xs uppercase tracking-[0.14em] text-[#6B6872] mb-1">
                          Shipping To
                        </p>
                        <p className="font-medium text-[#1A1A1F]">
                          {firstName} {lastName}
                        </p>
                        <p className="text-[#6B6872]">
                          {address}{apt ? `, ${apt}` : ''}, {city}, {stateName} {zip}
                        </p>
                        <p className="text-[#6B6872]">{email} · {phone}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setStep(0)}
                        className="text-xs font-semibold text-[#B8741A] self-start cursor-pointer"
                      >
                        Edit
                      </button>
                    </div>

                    <div className="py-4 flex justify-between gap-4 text-sm">
                      <div>
                        <p className="text-xs uppercase tracking-[0.14em] text-[#6B6872] mb-1">
                          Payment Method
                        </p>
                        <p className="font-medium text-[#1A1A1F] tabular-nums">
                          Card ending in {cardNumber.replace(/\D/g, '').slice(-4) || '4242'}
                        </p>
                        <p className="text-[#6B6872]">Expires {expiry}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="text-xs font-semibold text-[#B8741A] self-start cursor-pointer"
                      >
                        Edit
                      </button>
                    </div>

                    <div className="py-4 flex items-center gap-2.5 text-xs text-[#1A1A1F]">
                      <ShieldCheck className="w-4 h-4 text-[#D4A24C]" />
                      <span>Licensed provider consultation consent confirmed.</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Step Controls */}
            <div className="mt-8 pt-6 border-t border-[#E6DFCF] flex items-center justify-between gap-4">
              {step > 0 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => s - 1)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6B6872] hover:text-[#1A1A1F] cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>
              ) : (
                <span />
              )}

              {step < 3 ? (
                <MagneticButton variant="gold" size="lg" onClick={handleNext}>
                  Continue
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
              ) : (
                <MagneticButton
                  variant="gold"
                  size="lg"
                  disabled={submitting}
                  onClick={handlePlaceOrder}
                >
                  {submitting ? 'Confirming Order...' : `Place Order · ${formatCurrencyExact(total)}`}
                </MagneticButton>
              )}
            </div>
          </div>

          {/* Right: Order Summary Sidebar */}
          <aside className="lg:col-span-5 rounded-[24px] bg-[#F3EEE2] border border-[#E6DFCF] p-6 sm:p-8 lg:sticky lg:top-28 space-y-6">
            <h2 className="font-display text-2xl text-[#1A1A1F]">Order Summary</h2>

            <div className="space-y-4 max-h-[340px] overflow-y-auto pr-1">
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.plan}`}
                  className="flex items-center gap-3.5"
                >
                  <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-[#E6DFCF]">
                    <ProductVial
                      variant={item.product.vialVariant}
                      photoUrl={item.product.photoUrl}
                      alt={item.product.name}
                      compact
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-display text-base text-[#1A1A1F] truncate">
                      {item.product.name}
                    </p>
                    <p className="text-xs text-[#6B6872]">
                      {item.plan === 'quarterly' ? 'Quarterly (-15%)' : 'Monthly'} · Qty {item.quantity}
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-[#1A1A1F] tabular-nums">
                    {formatCurrency(item.lineTotal)}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-5 border-t border-[#E6DFCF] space-y-2 text-sm">
              <div className="flex justify-between text-[#6B6872]">
                <span>Subtotal</span>
                <span className="text-[#1A1A1F] tabular-nums">{formatCurrencyExact(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#1A1A1F]">
                  <span>Promo ({promoCode})</span>
                  <span className="text-[#B8741A] tabular-nums">-{formatCurrencyExact(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#6B6872]">
                <span>Online consultation</span>
                <span className="text-[#1A1A1F] font-medium">Included</span>
              </div>
              <div className="flex justify-between text-[#6B6872]">
                <span>Discreet shipping</span>
                <span className="text-[#1A1A1F] font-medium">Free</span>
              </div>
              <div className="pt-3 mt-2 border-t border-[#E6DFCF] flex justify-between items-baseline">
                <span className="font-semibold text-[#1A1A1F]">Total</span>
                <span className="font-display text-3xl text-[#1A1A1F] tabular-nums">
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
