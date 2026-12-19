import { BillingPlan } from '../types';

export const QUARTERLY_DISCOUNT = 0.15;
export const PROMO_CODES: Record<string, number> = {
  BECOME10: 0.1,
};

export const FREE_SHIPPING_THRESHOLD = 150;

export function getPlanMonthlyPrice(monthlyPrice: number, plan: BillingPlan): number {
  if (plan === 'quarterly') {
    return Math.round(monthlyPrice * (1 - QUARTERLY_DISCOUNT));
  }
  return monthlyPrice;
}

export function getPlanChargePrice(monthlyPrice: number, plan: BillingPlan): number {
  if (plan === 'quarterly') {
    return getPlanMonthlyPrice(monthlyPrice, 'quarterly') * 3;
  }
  return monthlyPrice;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatCurrencyExact(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatCardNumber(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 16);
  const groups = digits.match(/.{1,4}/g);
  return groups ? groups.join(' ') : digits;
}

export function formatExpiry(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  if (digits.length >= 3) {
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  }
  return digits;
}

export function generateOrderNumber(): string {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `BCM-${num}`;
}

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}
