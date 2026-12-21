import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { BrandLogo } from '../ui/BrandLogo';
import { MagneticButton } from '../ui/MagneticButton';
import { useCart } from '../../hooks/useCart';
import { useStore } from '../../store/useStore';
import { scrollToTarget } from '../../hooks/useLenis';
import { cn } from '../../utils/format';
import { patientAccountUrl } from '../../api/patientAuth';

const NAV_LINKS = [
  { label: 'Programs', href: '/programs', type: 'route' as const },
  { label: 'About', href: '/about', type: 'route' as const },
  { label: 'Contact', href: '/contact', type: 'route' as const },
];

export const Navbar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollY = useRef(0);

  const { itemCount } = useCart();
  const wishlistCount = useStore((s) => s.wishlist.length);
  const setCartOpen = useStore((s) => s.setCartOpen);
  const setWishlistOpen = useStore((s) => s.setWishlistOpen);
  const setSearchOpen = useStore((s) => s.setSearchOpen);
  const setAccountOpen = useStore((s) => s.setAccountOpen);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 80);

      if (y > 160 && y > lastScrollY.current + 6) {
        setHidden(true);
      } else if (y < lastScrollY.current - 6 || y <= 100) {
        setHidden(false);
      }
      lastScrollY.current = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleNavClick = (href: string, type: 'route' | 'hash' = 'hash') => {
    setMobileOpen(false);
    if (type === 'route') {
      navigate(href);
      return;
    }
    if (!isHome) {
      navigate('/');
      window.setTimeout(() => scrollToTarget(href), 280);
    } else {
      scrollToTarget(href);
    }
  };

  const heroTone = document.documentElement.dataset.heroTone;
  const useDarkText = scrolled || !isHome || heroTone === 'light';

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-400',
          hidden && !mobileOpen ? '-translate-y-full' : 'translate-y-0',
          useDarkText
            ? 'bg-[var(--brand-surface)]/80 backdrop-blur-xl border-b border-[var(--brand-border)]/90 shadow-[0_4px_24px_rgba(15,15,18,0.04)]'
            : 'bg-transparent border-b border-transparent'
        )}
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-5 md:px-8 h-20 flex items-center justify-between gap-3 md:gap-6">
          {/* Left: Brand Logo */}
          <Link
            to="/"
            onClick={() => isHome && scrollToTarget(0)}
            className="flex items-center shrink-0 focus-visible:outline-none"
            aria-label="Storefront home"
          >
            <BrandLogo
              variant={useDarkText ? 'light' : 'dark'}
              compact
              className="max-w-[42vw] sm:max-w-none [&>span:last-child]:max-sm:hidden"
            />
          </Link>

          {/* Center: Nav Links (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => handleNavClick(link.href, link.type)}
                className={cn(
                  'relative text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer py-1 transition-colors group',
                  useDarkText
                    ? 'text-[var(--brand-ink)]/80 hover:text-[var(--brand-ink)]'
                    : 'text-[var(--brand-surface)]/85 hover:text-[var(--brand-surface)]'
                )}
              >
                {link.label}
                <span className="absolute left-0 right-0 -bottom-0.5 h-[1px] bg-[var(--brand-accent)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              </button>
            ))}
          </nav>

          {/* Right: Utility Icons + Get Started CTA */}
            <div className="flex items-center gap-1 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search programs"
              className={cn(
                'h-10 w-10 rounded-full flex items-center justify-center transition-colors cursor-pointer shrink-0',
                useDarkText
                  ? 'text-[var(--brand-ink)] hover:bg-[var(--brand-ink)]/6'
                  : 'text-[var(--brand-surface)] hover:bg-[var(--brand-surface)]/12'
              )}
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <button
              type="button"
              onClick={() => setWishlistOpen(true)}
              aria-label={`Saved programs (${wishlistCount})`}
              className={cn(
                'hidden sm:flex relative h-10 w-10 rounded-full items-center justify-center transition-colors cursor-pointer shrink-0',
                useDarkText
                  ? 'text-[var(--brand-ink)] hover:bg-[var(--brand-ink)]/6'
                  : 'text-[var(--brand-surface)] hover:bg-[var(--brand-surface)]/12'
              )}
            >
              <Heart className="w-[18px] h-[18px]" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[var(--brand-ink)] text-[var(--brand-surface)] text-[10px] font-semibold flex items-center justify-center tabular-nums">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setAccountOpen(true)}
              aria-label="Patient account"
              className={cn(
                'hidden sm:flex h-10 w-10 rounded-full items-center justify-center transition-colors cursor-pointer shrink-0',
                useDarkText
                  ? 'text-[var(--brand-ink)] hover:bg-[var(--brand-ink)]/6'
                  : 'text-[var(--brand-surface)] hover:bg-[var(--brand-surface)]/12'
              )}
            >
              <User className="w-[18px] h-[18px]" />
            </button>

            <button
              id="navbar-cart-button"
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open shopping bag (${itemCount} items)`}
              className={cn(
                'relative h-10 w-10 rounded-full flex items-center justify-center transition-colors cursor-pointer shrink-0',
                useDarkText
                  ? 'text-[var(--brand-ink)] hover:bg-[var(--brand-ink)]/6'
                  : 'text-[var(--brand-surface)] hover:bg-[var(--brand-surface)]/12'
              )}
            >
              <ShoppingBag className="w-[18px] h-[18px]" />
              {itemCount > 0 && (
                <span
                  id="navbar-cart-badge"
                  className="absolute top-1 right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-gold-gradient text-[var(--brand-ink)] text-[10px] font-bold flex items-center justify-center tabular-nums shadow-sm"
                >
                  {itemCount}
                </span>
              )}
            </button>

            <a
              href={patientAccountUrl('signup')}
              className={cn(
                'inline-flex h-10 items-center rounded-full px-3 sm:px-4 text-sm font-medium transition-colors',
                useDarkText
                  ? 'text-[var(--brand-ink)] hover:bg-[var(--brand-ink)]/6'
                  : 'text-[var(--brand-surface)] hover:bg-[var(--brand-surface)]/12'
              )}
            >
              Sign up
            </a>

            <div className="hidden md:inline-flex">
              <MagneticButton
                variant="gold"
                size="sm"
                onClick={() => navigate('/programs')}
                className="ml-1"
              >
                View programs
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className={cn(
                'lg:hidden h-10 w-10 rounded-full flex items-center justify-center transition-colors cursor-pointer shrink-0',
                useDarkText
                  ? 'text-[var(--brand-ink)] hover:bg-[var(--brand-ink)]/6'
                  : 'text-[var(--brand-surface)] hover:bg-[var(--brand-surface)]/12'
              )}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[70] bg-[var(--brand-primary)] text-[var(--brand-surface)] flex flex-col justify-between p-6"
          >
            <div className="flex items-center justify-between h-14">
              <BrandLogo variant="dark" compact />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="h-11 w-11 rounded-full border border-[var(--brand-surface)]/20 flex items-center justify-center text-[var(--brand-surface)] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-5 my-auto py-8">
              {NAV_LINKS.map((link, i) => (
                <motion.button
                  key={link.href}
                  type="button"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.08 + i * 0.06,
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={() => handleNavClick(link.href, link.type)}
                  className="text-left font-display text-4xl sm:text-5xl text-[var(--brand-surface)] hover:text-[var(--brand-accent)] transition-colors cursor-pointer"
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.38, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="pt-4 flex flex-wrap gap-3"
              >
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setWishlistOpen(true);
                  }}
                  className="inline-flex items-center gap-2 text-sm text-[var(--brand-surface)]/75 hover:text-[var(--brand-surface)] py-2 pr-4 cursor-pointer"
                >
                  <Heart className="w-4 h-4 text-[var(--brand-accent)]" />
                  Saved ({wishlistCount})
                </button>
                <a
                  href={patientAccountUrl('signup')}
                  className="inline-flex items-center gap-2 text-sm text-[var(--brand-surface)]/75 hover:text-[var(--brand-surface)] py-2"
                >
                  <User className="w-4 h-4 text-[var(--brand-accent)]" />
                  Patient signup
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setAccountOpen(true);
                  }}
                  className="inline-flex items-center gap-2 text-sm text-[var(--brand-surface)]/75 hover:text-[var(--brand-surface)] py-2 cursor-pointer"
                >
                  <User className="w-4 h-4 text-[var(--brand-accent)]" />
                  Patient account
                </button>
              </motion.div>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.44, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-3"
            >
              <MagneticButton
                variant="gold"
                size="lg"
                className="w-full"
                onClick={() => {
                  setMobileOpen(false);
                  navigate('/programs');
                }}
              >
                View programs
              </MagneticButton>
              <p className="text-xs text-center text-[var(--brand-surface)]/50">
                Licensed U.S. Providers · Free Consultation · Discreet Delivery
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
