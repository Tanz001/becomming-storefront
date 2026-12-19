import { useMemo } from 'react';
import { useCatalogProducts } from '../store/useTenant';
import { useStore } from '../store/useStore';
import { getPlanChargePrice, getPlanMonthlyPrice, PROMO_CODES } from '../utils/format';

export function useCart() {
  const cart = useStore((s) => s.cart);
  const promoCode = useStore((s) => s.promoCode);
  const products = useCatalogProducts();
  const addToCart = useStore((s) => s.addToCart);
  const removeFromCart = useStore((s) => s.removeFromCart);
  const updateCartQuantity = useStore((s) => s.updateCartQuantity);
  const updateCartPlan = useStore((s) => s.updateCartPlan);
  const clearCart = useStore((s) => s.clearCart);
  const applyPromoCode = useStore((s) => s.applyPromoCode);
  const clearPromoCode = useStore((s) => s.clearPromoCode);

  const detailedItems = useMemo(() => {
    return cart
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);
        if (!product) return null;
        const unitMonthly = getPlanMonthlyPrice(product.monthlyPrice, item.plan);
        const unitCharge = getPlanChargePrice(product.monthlyPrice, item.plan);
        return {
          ...item,
          product,
          unitMonthly,
          unitCharge,
          lineTotal: unitCharge * item.quantity,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [cart, products]);

  const itemCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => detailedItems.reduce((acc, item) => acc + item.lineTotal, 0),
    [detailedItems]
  );

  const discountRate = promoCode ? PROMO_CODES[promoCode] ?? 0 : 0;
  const discount = Math.round(subtotal * discountRate * 100) / 100;
  const shipping = 0; // Complimentary express shipping included with wellness programs
  const total = Math.max(0, subtotal - discount + shipping);

  return {
    items: detailedItems,
    itemCount,
    subtotal,
    discount,
    discountRate,
    shipping,
    total,
    promoCode,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    updateCartPlan,
    clearCart,
    applyPromoCode,
    clearPromoCode,
  };
}
