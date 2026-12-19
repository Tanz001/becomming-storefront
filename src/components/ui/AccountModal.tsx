import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Heart, Package, ShieldCheck, X } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { formatCurrencyExact } from '../../utils/format';

export const AccountModal: React.FC = () => {
  const navigate = useNavigate();
  const open = useStore((s) => s.accountOpen);
  const setOpen = useStore((s) => s.setAccountOpen);
  const lastOrder = useStore((s) => s.lastOrder);
  const wishlistCount = useStore((s) => s.wishlist.length);
  const setWishlistOpen = useStore((s) => s.setWishlistOpen);
  const pushToast = useStore((s) => s.pushToast);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[90] bg-[#0F0F12]/60 backdrop-blur-sm flex items-center justify-center p-4"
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
            className="w-full max-w-md rounded-[28px] bg-[#FAF7F0] border border-[#E6DFCF] p-8 shadow-2xl relative space-y-6"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close portal"
              className="absolute top-5 right-5 h-9 w-9 rounded-full border border-[#E6DFCF] flex items-center justify-center text-[#1A1A1F] hover:border-[#D4A24C] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div>
              <p className="eyebrow">Patient Portal</p>
              <h2 className="font-display text-3xl text-[#1A1A1F] mt-1">
                Welcome back.
              </h2>
              <p className="text-sm text-[#6B6872] mt-1.5">
                Track active clinical reviews, saved programs, and discreet shipments in one calm space.
              </p>
            </div>

            {lastOrder ? (
              <div className="rounded-2xl bg-white border border-[#E6DFCF] p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A1A1F]">
                    <CheckCircle2 className="w-4 h-4 text-[#3DDC97]" />
                    Latest Order #{lastOrder.orderNumber}
                  </span>
                  <span className="text-xs text-[#B8741A] font-medium tabular-nums">
                    {formatCurrencyExact(lastOrder.total)}
                  </span>
                </div>
                <p className="text-xs text-[#6B6872]">
                  Status: Pending licensed provider review · {lastOrder.items.length} program(s)
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    navigate('/confirmation');
                  }}
                  className="text-xs font-semibold text-[#1A1A1F] border-b border-[#D4A24C] pb-0.5 hover:text-[#B8741A] cursor-pointer"
                >
                  View order timeline →
                </button>
              </div>
            ) : (
              <div className="rounded-2xl bg-[#F3EEE2] border border-[#E6DFCF] p-4 flex items-center gap-3">
                <Package className="w-5 h-5 text-[#D4A24C] shrink-0" />
                <p className="text-xs text-[#6B6872]">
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
                className="rounded-2xl bg-white border border-[#E6DFCF] p-4 text-left hover:border-[#D4A24C] transition-colors cursor-pointer"
              >
                <Heart className="w-4 h-4 text-[#D4A24C] mb-2" />
                <p className="text-sm font-semibold text-[#1A1A1F] tabular-nums">
                  {wishlistCount} Saved
                </p>
                <p className="text-xs text-[#6B6872]">View list</p>
              </button>

              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  pushToast('Care team ready', 'Messaging activates once your first intake is submitted.');
                }}
                className="rounded-2xl bg-white border border-[#E6DFCF] p-4 text-left hover:border-[#D4A24C] transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-[#D4A24C] mb-2" />
                <p className="text-sm font-semibold text-[#1A1A1F]">Care Team</p>
                <p className="text-xs text-[#6B6872]">Direct inbox</p>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
