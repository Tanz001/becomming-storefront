import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { BillingPlan, CartItem, CategoryId, OrderRecord, ToastMessage } from '../types';
import { PROMO_CODES } from '../utils/format';

interface AppState {
  // Persisted cart & wishlist
  cart: CartItem[];
  wishlist: string[];
  promoCode: string | null;
  lastOrder: OrderRecord | null;
  cookieDismissed: boolean;
  tenantId: string;

  // Ephemeral UI state
  cartOpen: boolean;
  wishlistOpen: boolean;
  searchOpen: boolean;
  quizOpen: boolean;
  accountOpen: boolean;
  quickViewProductId: string | null;
  activeCategory: CategoryId;
  toasts: ToastMessage[];

  // Actions
  addToCart: (productId: string, plan?: BillingPlan, quantity?: number, openDrawer?: boolean) => void;
  removeFromCart: (productId: string, plan: BillingPlan) => void;
  updateCartQuantity: (productId: string, plan: BillingPlan, quantity: number) => void;
  updateCartPlan: (productId: string, oldPlan: BillingPlan, newPlan: BillingPlan) => void;
  clearCart: () => void;

  toggleWishlist: (productId: string) => void;

  applyPromoCode: (code: string) => { ok: boolean; message: string };
  clearPromoCode: () => void;

  setLastOrder: (order: OrderRecord) => void;
  dismissCookie: () => void;
  setTenantId: (id: string) => void;

  setCartOpen: (open: boolean) => void;
  setWishlistOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setQuizOpen: (open: boolean) => void;
  setAccountOpen: (open: boolean) => void;
  setQuickViewProductId: (id: string | null) => void;
  setActiveCategory: (category: CategoryId) => void;

  pushToast: (title: string, description?: string, variant?: ToastMessage['variant']) => void;
  removeToast: (id: string) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      promoCode: null,
      lastOrder: null,
      cookieDismissed: false,
      tenantId: '',

      cartOpen: false,
      wishlistOpen: false,
      searchOpen: false,
      quizOpen: false,
      accountOpen: false,
      quickViewProductId: null,
      activeCategory: 'all',
      toasts: [],

      addToCart: (productId, plan = 'monthly', quantity = 1, openDrawer = false) => {
        set((state) => {
          const idx = state.cart.findIndex(
            (item) => item.productId === productId && item.plan === plan
          );
          let nextCart: CartItem[];
          if (idx > -1) {
            nextCart = state.cart.map((item, i) =>
              i === idx ? { ...item, quantity: Math.min(10, item.quantity + quantity) } : item
            );
          } else {
            nextCart = [...state.cart, { productId, plan, quantity }];
          }
          return {
            cart: nextCart,
            cartOpen: openDrawer ? true : state.cartOpen,
          };
        });
      },

      removeFromCart: (productId, plan) => {
        set((state) => ({
          cart: state.cart.filter(
            (item) => !(item.productId === productId && item.plan === plan)
          ),
        }));
      },

      updateCartQuantity: (productId, plan, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId, plan);
          return;
        }
        set((state) => ({
          cart: state.cart.map((item) =>
            item.productId === productId && item.plan === plan
              ? { ...item, quantity: Math.min(10, quantity) }
              : item
          ),
        }));
      },

      updateCartPlan: (productId, oldPlan, newPlan) => {
        if (oldPlan === newPlan) return;
        set((state) => {
          const oldItem = state.cart.find(
            (item) => item.productId === productId && item.plan === oldPlan
          );
          if (!oldItem) return state;
          const existingNew = state.cart.find(
            (item) => item.productId === productId && item.plan === newPlan
          );
          const filtered = state.cart.filter(
            (item) =>
              !(item.productId === productId && (item.plan === oldPlan || item.plan === newPlan))
          );
          const mergedQty = Math.min(10, oldItem.quantity + (existingNew?.quantity ?? 0));
          return {
            cart: [...filtered, { productId, plan: newPlan, quantity: mergedQty }],
          };
        });
      },

      clearCart: () => set({ cart: [], promoCode: null }),

      toggleWishlist: (productId) => {
        set((state) => {
          const exists = state.wishlist.includes(productId);
          return {
            wishlist: exists
              ? state.wishlist.filter((id) => id !== productId)
              : [...state.wishlist, productId],
          };
        });
      },

      applyPromoCode: (rawCode) => {
        const normalized = rawCode.trim().toUpperCase();
        if (PROMO_CODES[normalized]) {
          set({ promoCode: normalized });
          return { ok: true, message: `Code ${normalized} applied — 10% off your order.` };
        }
        return { ok: false, message: 'Code not recognized. Try BECOME10 for 10% off.' };
      },

      clearPromoCode: () => set({ promoCode: null }),

      setLastOrder: (order) => set({ lastOrder: order }),
      dismissCookie: () => set({ cookieDismissed: true }),
      setTenantId: (id) => set({ tenantId: id }),

      setCartOpen: (open) => set({ cartOpen: open }),
      setWishlistOpen: (open) => set({ wishlistOpen: open }),
      setSearchOpen: (open) => set({ searchOpen: open }),
      setQuizOpen: (open) => set({ quizOpen: open }),
      setAccountOpen: (open) => set({ accountOpen: open }),
      setQuickViewProductId: (id) => set({ quickViewProductId: id }),
      setActiveCategory: (category) => set({ activeCategory: category }),

      pushToast: (title, description, variant = 'default') => {
        const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        set((state) => ({
          toasts: [...state.toasts.slice(-2), { id, title, description, variant }],
        }));
        window.setTimeout(() => {
          get().removeToast(id);
        }, 3600);
      },

      removeToast: (id) =>
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== id),
        })),
    }),
    {
      name: 'becoming-store-v1',
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        promoCode: state.promoCode,
        lastOrder: state.lastOrder,
        cookieDismissed: state.cookieDismissed,
        tenantId: state.tenantId,
      }),
    }
  )
);
