import React from 'react';
import { cn } from '../../utils/format';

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
  animate = false,
}) => {
  const gradId = `becoming-gold-${variant}-${compact ? 'sm' : 'lg'}`;
  const textColor = variant === 'dark' ? '#FAF7F0' : '#1A1A1F';

  return (
    <span className={cn('inline-flex items-center gap-2.5 select-none shrink-0', className)}>
      <svg
        width={compact ? 32 : 40}
        height={compact ? 32 : 40}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id={gradId} x1="4" y1="6" x2="60" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFD27A" />
            <stop offset="50%" stopColor="#F5A623" />
            <stop offset="100%" stopColor="#B8741A" />
          </linearGradient>
        </defs>
        {/* Subtle flowing wave line behind script B */}
        <path
          d="M6 42 C18 36, 26 48, 38 40 C47 34, 52 28, 59 30"
          stroke={`url(#${gradId})`}
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.72"
          className={animate ? 'logo-stroke' : ''}
        />
        <path
          d="M10 47 C22 43, 30 53, 44 45 C50 41, 55 37, 58 36"
          stroke={`url(#${gradId})`}
          strokeWidth="1.1"
          strokeLinecap="round"
          opacity="0.45"
          className={animate ? 'logo-stroke' : ''}
        />
        {/* Graceful calligraphic script B */}
        <path
          d="M20 50 C20 34, 23 18, 26 11 C27.5 8, 35 7.5, 40.5 11.5 C46 15.5, 45 23.5, 37.5 27 C33.5 28.8, 28 29.2, 24.5 29 C34 28.2, 46 31.2, 46.5 40 C47 48.5, 37.5 53, 27 52 C21.5 51.5, 16 49.5, 13.5 46"
          stroke={`url(#${gradId})`}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={animate ? 'logo-stroke' : ''}
        />
        <path
          d="M21 15 C25 12, 31 11.5, 35 12.5"
          stroke={`url(#${gradId})`}
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.85"
          className={animate ? 'logo-stroke' : ''}
        />
      </svg>
      <span
        className={cn(
          'font-display font-medium whitespace-nowrap shrink-0 leading-none',
          compact ? 'text-[16px] tracking-[0.26em]' : 'text-[19px] tracking-[0.28em]'
        )}
        style={{ color: textColor }}
      >
        BECOMING
      </span>
    </span>
  );
};
