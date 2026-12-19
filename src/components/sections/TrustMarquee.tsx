import React from 'react';
import { TRUST_KEYWORDS } from '../../data/content';

export const TrustMarquee: React.FC = () => {
  const track = [...TRUST_KEYWORDS, ...TRUST_KEYWORDS, ...TRUST_KEYWORDS, ...TRUST_KEYWORDS];

  return (
    <section
      aria-label="Trust and care commitments"
      className="marquee-wrapper relative overflow-hidden bg-[var(--brand-ink)] border-y border-[var(--brand-accent)]/20 py-4 select-none"
    >
      <div className="animate-marquee items-center">
        {track.map((keyword, idx) => (
          <div key={`${keyword}-${idx}`} className="flex items-center shrink-0">
            <span className="text-xs uppercase tracking-[0.24em] text-[var(--brand-surface)]/88 font-medium px-8 whitespace-nowrap">
              {keyword}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-accent)]/80 shrink-0" aria-hidden="true" />
          </div>
        ))}
      </div>
    </section>
  );
};
