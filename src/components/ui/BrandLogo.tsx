import React from 'react';
import { cn } from '../../utils/format';
import { resolveAssetUrl } from '../../api/storefront';
import { useBrand } from '../../store/useTenant';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
  animate?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  compact = false,
  className,
}) => {
  const branding = useBrand();
  const textColor = variant === 'dark' ? 'var(--brand-surface)' : 'var(--brand-ink)';
  const accent = branding?.accentColor || 'var(--brand-accent)';
  const name = branding?.brandName || 'Store';
  const logoUrl = resolveAssetUrl(branding?.logoUrl);
  const mark = name.trim().slice(0, 1).toUpperCase() || 'S';

  return (
    <span className={cn('inline-flex items-center gap-2.5 select-none shrink-0', className)}>
      {logoUrl ? (
        <img
          src={logoUrl}
          alt=""
          className={cn('rounded-lg object-cover bg-white/10', compact ? 'h-8 w-8' : 'h-10 w-10')}
        />
      ) : (
        <span
          className={cn(
            'rounded-lg flex items-center justify-center font-semibold shrink-0',
            compact ? 'h-8 w-8 text-sm' : 'h-10 w-10 text-base'
          )}
          style={{ background: accent, color: 'var(--brand-on-accent)' }}
        >
          {mark}
        </span>
      )}
      <span
        className={cn(
          'font-display font-medium whitespace-nowrap shrink-0 leading-none max-w-[180px] truncate',
          compact ? 'text-[15px] tracking-[0.08em]' : 'text-[18px] tracking-[0.06em]'
        )}
        style={{ color: textColor }}
      >
        {name}
      </span>
    </span>
  );
};
