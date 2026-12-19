import gsap from 'gsap';

export function flyToCart(sourceEl: HTMLElement | null, onArrive?: () => void): void {
  const target = document.getElementById('navbar-cart-button');
  if (!sourceEl || !target) {
    onArrive?.();
    return;
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    onArrive?.();
    return;
  }

  const startRect = sourceEl.getBoundingClientRect();
  const endRect = target.getBoundingClientRect();

  const startX = startRect.left + startRect.width / 2;
  const startY = startRect.top + startRect.height / 2;
  const endX = endRect.left + endRect.width / 2;
  const endY = endRect.top + endRect.height / 2;

  const clone = document.createElement('div');
  clone.style.position = 'fixed';
  clone.style.left = `${startX - 24}px`;
  clone.style.top = `${startY - 24}px`;
  clone.style.width = '48px';
  clone.style.height = '48px';
  clone.style.borderRadius = '16px';
  clone.style.zIndex = '9999';
  clone.style.pointerEvents = 'none';
  clone.style.background = 'linear-gradient(135deg, var(--brand-accent-soft) 0%, var(--brand-accent) 55%, var(--brand-ink) 100%)';
  clone.style.boxShadow = '0 14px 32px rgba(212, 162, 76, 0.45)';
  clone.style.border = '1px solid rgba(255, 255, 255, 0.7)';
  clone.style.display = 'flex';
  clone.style.alignItems = 'center';
  clone.style.justifyContent = 'center';
  clone.innerHTML =
    '<span style="font-family: Playfair Display, serif; font-weight: 700; color: var(--brand-ink); font-size: 18px;">B</span>';

  document.body.appendChild(clone);

  const deltaX = endX - startX;
  const deltaY = endY - startY;
  const arcPeak = Math.min(-140, deltaY - 90);

  const tl = gsap.timeline({
    onComplete: () => {
      clone.remove();
      onArrive?.();
      gsap.fromTo(
        target,
        { scale: 1 },
        {
          scale: 1.24,
          duration: 0.16,
          yoyo: true,
          repeat: 1,
          ease: 'power2.out',
        }
      );
      const badge = document.getElementById('navbar-cart-badge');
      if (badge) {
        gsap.fromTo(
          badge,
          { scale: 0.6 },
          { scale: 1, duration: 0.35, ease: 'back.out(2.2)' }
        );
      }
    },
  });

  tl.to(
    clone,
    {
      x: deltaX,
      duration: 0.78,
      ease: 'power2.inOut',
    },
    0
  )
    .to(
      clone,
      {
        keyframes: [
          { y: arcPeak * 0.55, duration: 0.36, ease: 'power2.out' },
          { y: deltaY, duration: 0.42, ease: 'power2.in' },
        ],
      },
      0
    )
    .to(
      clone,
      {
        scale: 0.32,
        opacity: 0.85,
        rotation: 18,
        duration: 0.78,
        ease: 'power2.in',
      },
      0
    );
}
