import React from 'react';

interface UnavailableProps {
  message: string;
}

export const Unavailable: React.FC<UnavailableProps> = ({ message }) => {
  return (
    <div className="min-h-screen bg-[var(--brand-primary)] text-[var(--brand-surface)] flex items-center justify-center px-6">
      <div className="max-w-md text-center space-y-4">
        <p className="text-xs uppercase tracking-[0.22em] text-[var(--brand-accent)]">Storefront</p>
        <h1 className="font-display text-4xl">This shop is unavailable</h1>
        <p className="text-sm text-[var(--brand-surface)]/70 leading-relaxed">{message}</p>
        <p className="text-xs text-[var(--brand-surface)]/45">
          If you manage this brand, publish the storefront from the affiliate portal.
        </p>
      </div>
    </div>
  );
};
