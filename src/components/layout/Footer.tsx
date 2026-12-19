import React, { useState } from 'react';
import { ArrowRight, Instagram, Linkedin, Mail, ShieldCheck } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BrandLogo } from '../ui/BrandLogo';
import { useStore } from '../../store/useStore';
import { CategoryId } from '../../types';
import { scrollToTarget } from '../../hooks/useLenis';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const setActiveCategory = useStore((s) => s.setActiveCategory);
  const pushToast = useStore((s) => s.pushToast);
  const location = useLocation();
  const navigate = useNavigate();

  const jumpToCategory = (cat: CategoryId) => {
    setActiveCategory(cat);
    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(() => scrollToTarget('#programs'), 280);
    } else {
      scrollToTarget('#programs');
    }
  };

  const jumpToSection = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(() => scrollToTarget(id), 280);
    } else {
      scrollToTarget(id);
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
    pushToast('Welcome to Becoming', 'You are subscribed to editorial wellness notes.', 'success');
  };

  return (
    <footer className="bg-[#0F0F12] text-[#FAF7F0] border-t border-[#FAF7F0]/10">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-[#FAF7F0]/10">
          {/* Brand + Newsletter */}
          <div className="lg:col-span-4 space-y-6">
            <Link to="/" onClick={() => scrollToTarget(0)} className="inline-flex">
              <BrandLogo variant="dark" />
            </Link>
            <p className="text-sm text-[#FAF7F0]/65 leading-relaxed max-w-xs">
              Physician-guided wellness programs designed for calm, confident progress—delivered discreetly across the United States.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2.5 max-w-xs">
              <label htmlFor="footer-newsletter" className="text-xs uppercase tracking-[0.18em] text-[#D4A24C]">
                The Becoming Journal
              </label>
              <div className="flex items-center rounded-[14px] border border-[#FAF7F0]/15 bg-[#FAF7F0]/5 px-3 py-1.5 focus-within:border-[#D4A24C] transition-colors">
                <input
                  id="footer-newsletter"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={subscribed ? 'Subscribed — thank you' : 'Enter your email'}
                  className="bg-transparent text-sm text-[#FAF7F0] placeholder:text-[#FAF7F0]/40 flex-1 min-w-0 focus:outline-none py-1.5"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="h-8 w-8 rounded-full bg-gold-gradient text-[#1A1A1F] flex items-center justify-center shrink-0 hover:scale-105 transition-transform cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>

          {/* Link Columns */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#D4A24C] font-semibold">
              Programs
            </h3>
            <ul className="space-y-3 text-sm text-[#FAF7F0]/70">
              {[
                { label: 'Weight Management', id: 'weight-management' as CategoryId },
                { label: 'Hormone Therapy', id: 'hormone-therapy' as CategoryId },
                { label: 'Hair Restoration', id: 'hair-restoration' as CategoryId },
                { label: 'Skin & Dermatology', id: 'skin-dermatology' as CategoryId },
                { label: 'Sexual Wellness', id: 'sexual-wellness' as CategoryId },
                { label: 'Longevity', id: 'longevity' as CategoryId },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => jumpToCategory(item.id)}
                    className="hover:text-[#FAF7F0] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#D4A24C] font-semibold">
              Company
            </h3>
            <ul className="space-y-3 text-sm text-[#FAF7F0]/70">
              <li>
                <button type="button" onClick={() => jumpToSection('#how-it-works')} className="hover:text-[#FAF7F0] transition-colors cursor-pointer">
                  How It Works
                </button>
              </li>
              <li>
                <button type="button" onClick={() => jumpToSection('#why-becoming')} className="hover:text-[#FAF7F0] transition-colors cursor-pointer">
                  Why Becoming
                </button>
              </li>
              <li>
                <button type="button" onClick={() => jumpToSection('#results')} className="hover:text-[#FAF7F0] transition-colors cursor-pointer">
                  Member Stories
                </button>
              </li>
              <li>
                <button type="button" onClick={() => jumpToSection('#comparison')} className="hover:text-[#FAF7F0] transition-colors cursor-pointer">
                  Compare Care
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#D4A24C] font-semibold">
              Support
            </h3>
            <ul className="space-y-3 text-sm text-[#FAF7F0]/70">
              <li>
                <button type="button" onClick={() => jumpToSection('#faq')} className="hover:text-[#FAF7F0] transition-colors cursor-pointer">
                  FAQ
                </button>
              </li>
              <li>
                <a href="mailto:care@becomingwellness.com" className="hover:text-[#FAF7F0] transition-colors">
                  care@becomingwellness.com
                </a>
              </li>
              <li>
                <span className="text-[#FAF7F0]/55">Mon–Sun · 8am–8pm ET</span>
              </li>
              <li>
                <Link to="/checkout" className="hover:text-[#FAF7F0] transition-colors">
                  Order Checkout
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#D4A24C] font-semibold">
              Legal
            </h3>
            <ul className="space-y-3 text-sm text-[#FAF7F0]/70">
              <li>
                <span className="hover:text-[#FAF7F0] transition-colors cursor-default">
                  Privacy Policy
                </span>
              </li>
              <li>
                <span className="hover:text-[#FAF7F0] transition-colors cursor-default">
                  Telehealth Consent
                </span>
              </li>
              <li>
                <span className="hover:text-[#FAF7F0] transition-colors cursor-default">
                  Terms of Service
                </span>
              </li>
              <li>
                <span className="hover:text-[#FAF7F0] transition-colors cursor-default">
                  HIPAA Notice
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Medical Disclaimer */}
        <div className="py-8 border-b border-[#FAF7F0]/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-3 max-w-3xl">
            <ShieldCheck className="w-5 h-5 text-[#D4A24C] shrink-0 mt-0.5" />
            <p className="text-xs text-[#FAF7F0]/55 leading-relaxed">
              Treatments require an online evaluation by a licensed provider. Prescription medications are prescribed only if clinically appropriate. Results vary by individual and are not guaranteed. Information on this site is for educational wellness purposes and does not replace emergency medical care. Compounded medications are not FDA-approved.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="mailto:care@becomingwellness.com"
              aria-label="Email Becoming"
              className="h-9 w-9 rounded-full border border-[#FAF7F0]/15 flex items-center justify-center text-[#FAF7F0]/70 hover:border-[#D4A24C] hover:text-[#D4A24C] transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => pushToast('Follow @becomingwellness', 'Editorial wellness stories published weekly.')}
              aria-label="Becoming on Instagram"
              className="h-9 w-9 rounded-full border border-[#FAF7F0]/15 flex items-center justify-center text-[#FAF7F0]/70 hover:border-[#D4A24C] hover:text-[#D4A24C] transition-colors cursor-pointer"
            >
              <Instagram className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => pushToast('Becoming on LinkedIn', 'Clinician network and medical advisory updates.')}
              aria-label="Becoming on LinkedIn"
              className="h-9 w-9 rounded-full border border-[#FAF7F0]/15 flex items-center justify-center text-[#FAF7F0]/70 hover:border-[#D4A24C] hover:text-[#D4A24C] transition-colors cursor-pointer"
            >
              <Linkedin className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF7F0]/45">
          <p>© {new Date().getFullYear()} BECOMING Wellness. All rights reserved.</p>
          <p className="tracking-[0.14em] uppercase text-[#D4A24C]/75">Starts Here.</p>
        </div>
      </div>
    </footer>
  );
};
