import React, { useState } from 'react';
import { VialVariant } from '../../types';
import { cn } from '../../utils/format';
import { useBrand } from '../../store/useTenant';

interface ProductVialProps {
  variant: VialVariant;
  label?: string;
  sublabel?: string;
  photoUrl?: string;
  alt?: string;
  className?: string;
  compact?: boolean;
}

const PALETTE: Record<
  VialVariant,
  { bg: string; body: string; bodyLight: string; cap: string; text: string; accent: string }
> = {
  obsidian: {
    bg: 'radial-gradient(circle at 50% 35%, #EFE9DA 0%, #E5DCCB 100%)',
    body: '#16161B',
    bodyLight: '#363641',
    cap: 'var(--brand-accent)',
    text: 'var(--brand-surface)',
    accent: 'var(--brand-accent)',
  },
  ivory: {
    bg: 'radial-gradient(circle at 50% 30%, #26262C 0%, #141418 100%)',
    body: '#F7F3EA',
    bodyLight: '#FFFFFF',
    cap: 'var(--brand-accent)',
    text: 'var(--brand-ink)',
    accent: 'var(--brand-accent-deep)',
  },
  amber: {
    bg: 'radial-gradient(circle at 50% 30%, #F4EDE0 0%, #E7DCC8 100%)',
    body: '#6B3D18',
    bodyLight: '#A8672D',
    cap: '#1C1C22',
    text: 'var(--brand-surface)',
    accent: 'var(--brand-accent-soft)',
  },
  frosted: {
    bg: 'radial-gradient(circle at 50% 30%, #232329 0%, #121216 100%)',
    body: '#E8E3D9',
    bodyLight: '#FAF8F4',
    cap: 'var(--brand-accent)',
    text: 'var(--brand-ink)',
    accent: 'var(--brand-accent-deep)',
  },
  'charcoal-dropper': {
    bg: 'radial-gradient(circle at 50% 35%, #F2ECE0 0%, #E2D7C5 100%)',
    body: '#222229',
    bodyLight: '#494956',
    cap: 'var(--brand-accent)',
    text: 'var(--brand-surface)',
    accent: 'var(--brand-accent-soft)',
  },
  'cream-jar': {
    bg: 'radial-gradient(circle at 50% 35%, #F7F2E8 0%, #EAE0CE 100%)',
    body: '#F5EFE3',
    bodyLight: '#FFFFFF',
    cap: 'var(--brand-accent)',
    text: 'var(--brand-ink)',
    accent: 'var(--brand-accent-deep)',
  },
};

function vialBrandLabel(name?: string) {
  const cleaned = (name || 'RX').trim().toUpperCase();
  if (cleaned.length <= 12) return cleaned;
  return (cleaned.split(/\s+/)[0] || cleaned).slice(0, 12);
}

export const ProductVial: React.FC<ProductVialProps> = ({
  variant,
  label,
  sublabel,
  photoUrl,
  alt,
  className,
  compact = false,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const brandName = useBrand()?.brandName;
  const resolvedLabel = vialBrandLabel(label || brandName);
  const p = PALETTE[variant];

  if (photoUrl && !imgFailed) {
    return (
      <div
        className={cn('relative w-full h-full overflow-hidden', className)}
        style={{ background: p.bg }}
      >
        <img
          src={photoUrl}
          alt={alt || `${resolvedLabel} wellness formulation`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="product-media-zoom w-full h-full object-cover"
        />
      </div>
    );
  }

  const gradId = `vial-body-${variant}-${compact ? 'sm' : 'lg'}`;
  const capId = `vial-cap-${variant}-${compact ? 'sm' : 'lg'}`;

  return (
    <div
      className={cn(
        'relative w-full h-full flex items-center justify-center overflow-hidden select-none',
        className
      )}
      style={{ background: p.bg }}
      role="img"
      aria-label={alt || `${resolvedLabel} apothecary packaging`}

    >
      {/* Subtle plinth shadow */}
      <div
        className="absolute bottom-[14%] w-[46%] h-[8%] rounded-full opacity-25 blur-md"
        style={{ background: 'var(--brand-primary)' }}
      />

      <svg
        viewBox="0 0 220 260"
        className={cn(
          'product-media-zoom relative z-10',
          compact ? 'w-[76%] h-[76%]' : 'w-[72%] h-[78%]'
        )}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={gradId} x1="55" y1="0" x2="165" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={p.body} />
            <stop offset="28%" stopColor={p.bodyLight} />
            <stop offset="68%" stopColor={p.body} />
            <stop offset="100%" stopColor="var(--brand-primary)" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id={capId} x1="72" y1="0" x2="148" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--brand-accent-deep)" />
            <stop offset="35%" stopColor="var(--brand-accent-soft)" />
            <stop offset="70%" stopColor="var(--brand-accent)" />
            <stop offset="100%" stopColor="var(--brand-accent-deep)" />
          </linearGradient>
        </defs>

        {variant === 'cream-jar' ? (
          <>
            {/* Sculpted travertine plinth */}
            <rect x="34" y="198" width="152" height="18" rx="4" fill="#D9CEBB" opacity="0.55" />
            {/* Wide alabaster cream jar */}
            <rect x="52" y="114" width="116" height="86" rx="14" fill={`url(#${gradId})`} />
            <rect x="50" y="92" width="120" height="28" rx="8" fill={`url(#${capId})`} />
            <line x1="50" y1="118" x2="170" y2="118" stroke="var(--brand-surface)" strokeOpacity="0.35" strokeWidth="1" />
            <rect x="64" y="138" width="92" height="40" rx="4" fill="var(--brand-surface)" fillOpacity="0.92" />
            <text
              x="110"
              y="156"
              textAnchor="middle"
              fill="var(--brand-ink)"
              fontFamily="Playfair Display, Georgia, serif"
              fontSize="10"
              letterSpacing="2.8"
            >
              {resolvedLabel}
            </text>
            {sublabel && (
              <text
                x="110"
                y="170"
                textAnchor="middle"
                fill="var(--brand-muted)"
                fontFamily="Inter, sans-serif"
                fontSize="6.5"
                letterSpacing="1.2"
              >
                {sublabel.toUpperCase()}
              </text>
            )}
          </>
        ) : variant === 'charcoal-dropper' ? (
          <>
            <rect x="44" y="216" width="132" height="14" rx="4" fill="#CEC2AE" opacity="0.55" />
            {/* Dropper bulb */}
            <path d="M98 40 C98 28, 122 28, 122 40 L124 62 L96 62 Z" fill="var(--brand-ink)" />
            {/* Gold collar */}
            <rect x="90" y="60" width="40" height="18" rx="4" fill={`url(#${capId})`} />
            {/* Bottle shoulder + body */}
            <path
              d="M90 78 C90 88, 66 96, 66 116 L66 206 C66 213, 72 218, 80 218 L140 218 C148 218, 154 213, 154 206 L154 116 C154 96, 130 88, 130 78 Z"
              fill={`url(#${gradId})`}
            />
            <rect x="74" y="130" width="72" height="62" rx="3" fill="var(--brand-surface)" fillOpacity="0.94" />
            <text
              x="110"
              y="156"
              textAnchor="middle"
              fill="var(--brand-ink)"
              fontFamily="Playfair Display, Georgia, serif"
              fontSize="8.8"
              letterSpacing="2.2"
            >
              {resolvedLabel}
            </text>
            <line x1="88" y1="165" x2="132" y2="165" stroke="var(--brand-accent)" strokeWidth="1" />
            {sublabel && (
              <text
                x="110"
                y="178"
                textAnchor="middle"
                fill="var(--brand-muted)"
                fontFamily="Inter, sans-serif"
                fontSize="6"
                letterSpacing="1"
              >
                {sublabel.toUpperCase()}
              </text>
            )}
          </>
        ) : (
          <>
            {/* Plinth */}
            <rect x="46" y="216" width="128" height="14" rx="4" fill="#B8AC97" opacity="0.32" />
            {/* Brushed gold cap */}
            <rect x="82" y="44" width="56" height="32" rx="8" fill={`url(#${capId})`} />
            <rect x="86" y="76" width="48" height="10" rx="2" fill="var(--brand-ink)" opacity="0.35" />
            {/* Vial body */}
            <path
              d="M84 86 C84 96, 62 106, 62 124 L62 204 C62 212, 68 218, 76 218 L144 218 C152 218, 158 212, 158 204 L158 124 C158 106, 136 96, 136 86 Z"
              fill={`url(#${gradId})`}
            />
            {/* Minimalist label */}
            <rect
              x="71"
              y="128"
              width="78"
              height="68"
              rx="4"
              fill={variant === 'ivory' || variant === 'frosted' ? 'var(--brand-ink)' : 'var(--brand-surface)'}
              fillOpacity={variant === 'ivory' || variant === 'frosted' ? 0.92 : 0.94}
            />
            <text
              x="110"
              y="156"
              textAnchor="middle"
              fill={variant === 'ivory' || variant === 'frosted' ? 'var(--brand-surface)' : 'var(--brand-ink)'}
              fontFamily="Playfair Display, Georgia, serif"
              fontSize="9.2"
              letterSpacing="2.4"
            >
              {resolvedLabel}
            </text>
            <line x1="88" y1="166" x2="132" y2="166" stroke="var(--brand-accent)" strokeWidth="1" />
            {sublabel && (
              <text
                x="110"
                y="180"
                textAnchor="middle"
                fill={variant === 'ivory' || variant === 'frosted' ? 'var(--brand-accent)' : 'var(--brand-muted)'}
                fontFamily="Inter, sans-serif"
                fontSize="6"
                letterSpacing="1.2"
              >
                {sublabel.toUpperCase()}
              </text>
            )}
            {/* Subtle highlight sheen */}
            <path d="M76 112 L76 206" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="2.5" strokeLinecap="round" />
          </>
        )}
      </svg>
    </div>
  );
};
