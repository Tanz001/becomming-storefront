import React, { useEffect, useRef, useState } from 'react';
import {
  capturePayPalCheckoutOrder,
  createPayPalCheckoutOrder,
  fetchPayPalConfig,
  loadPayPalSdk,
  type CapturedOrder,
  type CheckoutCartItem,
  type CheckoutCustomer,
} from '../../api/checkout';

interface PayPalCheckoutButtonsProps {
  items: CheckoutCartItem[];
  customer: CheckoutCustomer;
  promoCode: string | null;
  disabled?: boolean;
  onPaid: (order: CapturedOrder) => void;
  onError: (message: string) => void;
}

export const PayPalCheckoutButtons: React.FC<PayPalCheckoutButtonsProps> = ({
  items,
  customer,
  promoCode,
  disabled,
  onPaid,
  onError,
}) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const payloadRef = useRef({ items, customer, promoCode, onPaid, onError });
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [message, setMessage] = useState('Loading PayPal…');

  payloadRef.current = { items, customer, promoCode, onPaid, onError };

  useEffect(() => {
    let cancelled = false;
    const host = hostRef.current;
    if (!host) return;

    host.innerHTML = '';

    (async () => {
      try {
        const config = await fetchPayPalConfig();
        if (!config.enabled || !config.clientId) {
          throw new Error('PayPal is not configured on the server yet.');
        }
        await loadPayPalSdk(config.clientId, config.currency || 'USD');
        if (cancelled || !window.paypal || !hostRef.current) return;

        await window.paypal
          .Buttons({
            style: { layout: 'vertical', color: 'gold', shape: 'pill', label: 'paypal' },
            onClick: (_data: unknown, actions: { reject: () => void; resolve: () => void }) => {
              if (disabled) {
                payloadRef.current.onError('Complete checkout details before paying.');
                return actions.reject();
              }
              return actions.resolve();
            },
            createOrder: async () => {
              const created = await createPayPalCheckoutOrder({
                items: payloadRef.current.items,
                customer: payloadRef.current.customer,
                promoCode: payloadRef.current.promoCode,
              });
              return created.paypalOrderId;
            },
            onApprove: async (data: { orderID: string }) => {
              const captured = await capturePayPalCheckoutOrder(data.orderID);
              payloadRef.current.onPaid(captured);
            },
            onCancel: () => {
              payloadRef.current.onError('PayPal checkout was cancelled. You can try again.');
            },
            onError: (err: unknown) => {
              const text = err instanceof Error ? err.message : 'PayPal payment failed. Please try again.';
              payloadRef.current.onError(text);
            },
          })
          .render(hostRef.current);

        if (!cancelled) {
          setStatus('ready');
          setMessage('');
        }
      } catch (err) {
        if (cancelled) return;
        const text = err instanceof Error ? err.message : 'Unable to start PayPal checkout.';
        setStatus('error');
        setMessage(text);
        payloadRef.current.onError(text);
      }
    })();

    return () => {
      cancelled = true;
      if (host) host.innerHTML = '';
    };
  }, [disabled]);

  return (
    <div className="space-y-3">
      {status !== 'ready' && (
        <p className={`text-xs ${status === 'error' ? 'text-[#FF5C6C]' : 'text-[var(--brand-muted)]'}`}>
          {message}
        </p>
      )}
      <div ref={hostRef} className={disabled ? 'pointer-events-none opacity-50' : ''} />
    </div>
  );
};
