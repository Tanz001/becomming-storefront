import { apiBase, resolveStoreKey } from './storefront';
import type { BillingPlan } from '../types';

export interface PayPalPublicConfig {
  enabled: boolean;
  clientId: string;
  env: 'sandbox' | 'production';
  currency: string;
}

export interface CheckoutCustomer {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  apt?: string;
  city: string;
  state: string;
  zip: string;
}

export interface CheckoutCartItem {
  productId: string;
  plan: BillingPlan;
  quantity: number;
}

export interface CreatedPayPalOrder {
  orderId: string;
  orderNumber: string;
  paypalOrderId: string;
  total: number;
  currency: string;
}

export interface CapturedOrder {
  id: string;
  orderNumber: string;
  status: string;
  createdAt: string;
  paidAt: string | null;
  affiliateId: string;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  promoCode: string | null;
  paypalOrderId: string;
  paypalCaptureId: string | null;
  customer: CheckoutCustomer;
  items: Array<{
    productId: string;
    name: string;
    categoryLabel: string;
    plan: BillingPlan;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
  }>;
}

async function parseResponse<T>(res: Response): Promise<T> {
  const payload = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(payload?.message || 'Checkout request failed');
  }
  return payload.data as T;
}

export async function fetchPayPalConfig(): Promise<PayPalPublicConfig> {
  const res = await fetch(`${apiBase()}/api/v1/checkout/paypal-config`);
  return parseResponse<PayPalPublicConfig>(res);
}

export async function createPayPalCheckoutOrder(input: {
  items: CheckoutCartItem[];
  customer: CheckoutCustomer;
  promoCode: string | null;
}): Promise<CreatedPayPalOrder> {
  const { subdomain, host } = resolveStoreKey();
  const token = localStorage.getItem('becoming_patient_token');
  if (!token) {
    throw new Error('Create a patient account to buy products.');
  }
  const res = await fetch(`${apiBase()}/api/v1/checkout/paypal/orders`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      store: subdomain,
      host,
      channel: 'storefront',
      items: input.items,
      customer: input.customer,
      promoCode: input.promoCode,
    }),
  });
  return parseResponse<CreatedPayPalOrder>(res);
}

export async function capturePayPalCheckoutOrder(paypalOrderId: string): Promise<CapturedOrder> {
  const res = await fetch(
    `${apiBase()}/api/v1/checkout/paypal/orders/${encodeURIComponent(paypalOrderId)}/capture`,
    { method: 'POST' }
  );
  return parseResponse<CapturedOrder>(res);
}

declare global {
  interface Window {
    paypal?: {
      Buttons: (options: Record<string, unknown>) => {
        render: (selector: string | HTMLElement) => Promise<void>;
        close?: () => void;
      };
    };
  }
}

let sdkPromise: Promise<void> | null = null;

export function loadPayPalSdk(clientId: string, currency = 'USD') {
  if (window.paypal) return Promise.resolve();
  if (sdkPromise) return sdkPromise;

  sdkPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>('script[data-paypal-sdk="true"]');
    if (existing) {
      existing.addEventListener('load', () => resolve());
      existing.addEventListener('error', () => reject(new Error('Unable to load PayPal')));
      return;
    }

    const script = document.createElement('script');
    script.src = `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(clientId)}&currency=${encodeURIComponent(currency)}&intent=capture&components=buttons`;
    script.async = true;
    script.dataset.paypalSdk = 'true';
    script.onload = () => resolve();
    script.onerror = () => {
      sdkPromise = null;
      reject(new Error('Unable to load PayPal'));
    };
    document.body.appendChild(script);
  });

  return sdkPromise;
}
