import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Heart, Package, ShieldCheck, X } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { formatCurrencyExact } from '../../utils/format';
import {
  fetchPatientSession,
  patientAccountUrl,
  setPatientToken,
  type PatientSession,
} from '../../api/patientAuth';

export const AccountModal: React.FC = () => {
  const navigate = useNavigate();
  const open = useStore((s) => s.accountOpen);
  const setOpen = useStore((s) => s.setAccountOpen);
  const lastOrder = useStore((s) => s.lastOrder);
  const wishlistCount = useStore((s) => s.wishlist.length);
  const setWishlistOpen = useStore((s) => s.setWishlistOpen);
  const pushToast = useStore((s) => s.pushToast);
  const [patient, setPatient] = useState<PatientSession | null>(null);

  useEffect(() => {
    if (!open) return;
    void fetchPatientSession().then(setPatient);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[90] bg-[var(--brand-primary)]/60 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Patient portal"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-[28px] bg-[var(--brand-surface)] border border-[var(--brand-border)] p-8 shadow-2xl relative space-y-6"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close portal"
              className="absolute top-5 right-5 h-9 w-9 rounded-full border border-[var(--brand-border)] flex items-center justify-center text-[var(--brand-ink)] hover:border-[var(--brand-accent)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div>
              <p className="eyebrow">Patient Portal</p>
              <h2 className="font-display text-3xl text-[var(--brand-ink)] mt-1">
                {patient ? `Hi, ${patient.firstName}.` : 'Create an account to buy.'}
              </h2>
              <p className="text-sm text-[var(--brand-muted)] mt-1.5">
                {patient
                  ? `Signed in as ${patient.email}.`
                  : 'Sign up on the main Becoming site. We keep a record that you came from this storefront so partner commission stays attached.'}
              </p>
            </div>

            {!patient && (
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={patientAccountUrl('signup')}
                  className="rounded-2xl bg-[var(--brand-ink)] text-[var(--brand-surface)] px-4 py-3 text-center text-sm font-semibold"
                >
                  Sign up
                </a>
                <a
                  href={patientAccountUrl('login')}
                  className="rounded-2xl bg-white border border-[var(--brand-border)] px-4 py-3 text-center text-sm font-semibold text-[var(--brand-ink)]"
                >
                  Sign in
                </a>
              </div>
            )}

            {patient && (
              <button
                type="button"
                onClick={() => {
                  setPatientToken(null);
                  setPatient(null);
                  pushToast('Signed out', 'Create or sign in to an account before checkout.');
                }}
                className="text-xs font-semibold text-[var(--brand-ink)] border-b border-[var(--brand-accent)] pb-0.5 cursor-pointer"
              >
                Sign out
              </button>
            )}

            {lastOrder ? (
              <div className="rounded-2xl bg-white border border-[var(--brand-border)] p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand-ink)]">
                    <CheckCircle2 className="w-4 h-4 text-[#3DDC97]" />
                    Latest Order #{lastOrder.orderNumber}
                  </span>
                  <span className="text-xs text-[var(--brand-accent-deep)] font-medium tabular-nums">
                    {formatCurrencyExact(lastOrder.total)}
                  </span>
                </div>
                <p className="text-xs text-[var(--brand-muted)]">
                  Status: Pending licensed provider review · {lastOrder.items.length} program(s)
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    navigate('/confirmation');
                  }}
                  className="text-xs font-semibold text-[var(--brand-ink)] border-b border-[var(--brand-accent)] pb-0.5 hover:text-[var(--brand-accent-deep)] cursor-pointer"
                >
                  View order timeline →
                </button>
              </div>
            ) : (
              <div className="rounded-2xl bg-[var(--brand-surface-2)] border border-[var(--brand-border)] p-4 flex items-center gap-3">
                <Package className="w-5 h-5 text-[var(--brand-accent)] shrink-0" />
                <p className="text-xs text-[var(--brand-muted)]">
                  No active orders yet. Your consultation and shipment tracker will appear here after checkout.
                </p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  setWishlistOpen(true);
                }}
                className="rounded-2xl bg-white border border-[var(--brand-border)] p-4 text-left hover:border-[var(--brand-accent)] transition-colors cursor-pointer"
              >
                <Heart className="w-4 h-4 text-[var(--brand-accent)] mb-2" />
                <p className="text-sm font-semibold text-[var(--brand-ink)] tabular-nums">
                  {wishlistCount} Saved
                </p>
                <p className="text-xs text-[var(--brand-muted)]">View list</p>
              </button>

              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  pushToast('Care team ready', 'Messaging activates once your first intake is submitted.');
                }}
                className="rounded-2xl bg-white border border-[var(--brand-border)] p-4 text-left hover:border-[var(--brand-accent)] transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-[var(--brand-accent)] mb-2" />
                <p className="text-sm font-semibold text-[var(--brand-ink)]">Care Team</p>
                <p className="text-xs text-[var(--brand-muted)]">Direct inbox</p>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
