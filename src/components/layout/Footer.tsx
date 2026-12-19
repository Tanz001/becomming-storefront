import React, { useState } from 'react';
import { ArrowRight, Instagram, Linkedin, Mail, ShieldCheck } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BrandLogo } from '../ui/BrandLogo';
import { useStore } from '../../store/useStore';
import { scrollToTarget } from '../../hooks/useLenis';
import { useBrand, useCatalogCategories } from '../../store/useTenant';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const setActiveCategory = useStore((s) => s.setActiveCategory);
  const pushToast = useStore((s) => s.pushToast);
  const location = useLocation();
  const navigate = useNavigate();
  const branding = useBrand();
  const categories = useCatalogCategories();
  const brandName = branding?.brandName || 'Clinic';
  const supportEmail = branding?.supportEmail || '';


  const jumpToCategory = (cat: string) => {
    setActiveCategory(cat);
    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(() => scrollToTarget('#programs'), 280);
    } else {
      scrollToTarget('#programs');
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      pushToast('Please enter a valid email address.', undefined, 'danger');
      return;
    }
    setSubscribed(true);
    setEmail('');
    pushToast(`Welcome to ${brandName}`, 'You are subscribed to care updates.', 'success');
  };

  return (
    <footer className="bg-[var(--brand-primary)] text-[var(--brand-surface)] border-t border-[var(--brand-surface)]/10">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-[var(--brand-surface)]/10">
          {/* Brand + Newsletter */}
          <div className="lg:col-span-4 space-y-6">
            <Link to="/" onClick={() => scrollToTarget(0)} className="inline-flex">
              <BrandLogo variant="dark" />
            </Link>
            <p className="text-sm text-[var(--brand-surface)]/65 leading-relaxed max-w-xs">
              {branding?.tagline ||
                'Physician-guided wellness programs designed for calm, confident progress—delivered discreetly across the United States.'}
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2.5 max-w-xs">
              <label htmlFor="footer-newsletter" className="text-xs uppercase tracking-[0.18em] text-[var(--brand-accent)]">
                {brandName} updates
              </label>
              <div className="flex items-center rounded-[14px] border border-[var(--brand-surface)]/15 bg-[var(--brand-surface)]/5 px-3 py-1.5 focus-within:border-[var(--brand-accent)] transition-colors">
                <input
                  id="footer-newsletter"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={subscribed ? 'Subscribed — thank you' : 'Enter your email'}
                  className="bg-transparent text-sm text-[var(--brand-surface)] placeholder:text-[var(--brand-surface)]/40 flex-1 min-w-0 focus:outline-none py-1.5"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="h-8 w-8 rounded-full bg-gold-gradient text-[var(--brand-ink)] flex items-center justify-center shrink-0 hover:scale-105 transition-transform cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>

          {/* Link Columns */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[var(--brand-accent)] font-semibold">
              Programs
            </h3>
            <ul className="space-y-3 text-sm text-[var(--brand-surface)]/70">
              <li>
                <Link to="/programs" className="hover:text-[var(--brand-surface)] transition-colors">
                  All programs
                </Link>
              </li>
              {categories.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => jumpToCategory(item.id)}
                    className="hover:text-[var(--brand-surface)] transition-colors cursor-pointer"
                  >
                    {item.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[var(--brand-accent)] font-semibold">
              Company
            </h3>
            <ul className="space-y-3 text-sm text-[var(--brand-surface)]/70">
              <li>
                <Link to="/about" className="hover:text-[var(--brand-surface)] transition-colors">
                  About {brandName}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[var(--brand-accent)] font-semibold">
              Support
            </h3>
            <ul className="space-y-3 text-sm text-[var(--brand-surface)]/70">
              <li>
                <Link to="/contact" className="hover:text-[var(--brand-surface)] transition-colors">
                  Contact
                </Link>
              </li>
              {supportEmail ? (
                <li>
                  <a href={`mailto:${supportEmail}`} className="hover:text-[var(--brand-surface)] transition-colors">
                    {supportEmail}
                  </a>
                </li>
              ) : null}

              <li>
                <span className="text-[var(--brand-surface)]/55">Mon–Sun · 8am–8pm ET</span>
              </li>
              <li>
                <Link to="/checkout" className="hover:text-[var(--brand-surface)] transition-colors">
                  Order Checkout
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[var(--brand-accent)] font-semibold">
              Legal
            </h3>
            <ul className="space-y-3 text-sm text-[var(--brand-surface)]/70">
              <li>
                <Link to="/legal/privacy" className="hover:text-[var(--brand-surface)] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/legal/consent" className="hover:text-[var(--brand-surface)] transition-colors">
                  Telehealth Consent
                </Link>
              </li>
              <li>
                <Link to="/legal/terms" className="hover:text-[var(--brand-surface)] transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/legal/hipaa" className="hover:text-[var(--brand-surface)] transition-colors">
                  HIPAA Notice
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Medical Disclaimer */}
        <div className="py-8 border-b border-[var(--brand-surface)]/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-3 max-w-3xl">
            <ShieldCheck className="w-5 h-5 text-[var(--brand-accent)] shrink-0 mt-0.5" />
            <p className="text-xs text-[var(--brand-surface)]/55 leading-relaxed">
              Treatments require an online evaluation by a licensed provider. Prescription medications are prescribed only if clinically appropriate. Results vary by individual and are not guaranteed. Information on this site is for educational wellness purposes and does not replace emergency medical care. Compounded medications are not FDA-approved.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={`mailto:${supportEmail}`}
              aria-label={`Email ${brandName}`}
              className="h-9 w-9 rounded-full border border-[var(--brand-surface)]/15 flex items-center justify-center text-[var(--brand-surface)]/70 hover:border-[var(--brand-accent)] hover:text-[var(--brand-accent)] transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => pushToast(brandName, 'Follow this clinic for program updates.')}
              aria-label={`${brandName} on Instagram`}
              className="h-9 w-9 rounded-full border border-[var(--brand-surface)]/15 flex items-center justify-center text-[var(--brand-surface)]/70 hover:border-[var(--brand-accent)] hover:text-[var(--brand-accent)] transition-colors cursor-pointer"
            >
              <Instagram className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => pushToast(brandName, 'Clinician network and care updates.')}
              aria-label={`${brandName} on LinkedIn`}
              className="h-9 w-9 rounded-full border border-[var(--brand-surface)]/15 flex items-center justify-center text-[var(--brand-surface)]/70 hover:border-[var(--brand-accent)] hover:text-[var(--brand-accent)] transition-colors cursor-pointer"
            >
              <Linkedin className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--brand-surface)]/45">
          <p>© {new Date().getFullYear()} {brandName}. All rights reserved.</p>
          <p className="tracking-[0.14em] uppercase text-[var(--brand-accent)]/75">Starts Here.</p>
        </div>
      </div>
    </footer>
  );
};
