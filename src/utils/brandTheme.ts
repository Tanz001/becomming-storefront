import type { StorefrontBranding } from '../types';
import { resolveAssetUrl } from '../api/storefront';

const DEFAULT_PRIMARY = '#0B0B10';
const DEFAULT_ACCENT = '#F5A623';

function clamp(n: number) {
  return Math.min(255, Math.max(0, Math.round(n)));
}

export function normalizeHex(value?: string | null, fallback = DEFAULT_PRIMARY) {
  const raw = String(value || '').trim();
  const hex = raw.startsWith('#') ? raw : `#${raw}`;
  if (/^#[0-9A-Fa-f]{6}$/.test(hex)) return hex.toUpperCase();
  if (/^#[0-9A-Fa-f]{3}$/.test(hex)) {
    const r = hex[1];
    const g = hex[2];
    const b = hex[3];
    return `#${r}${r}${g}${g}${b}${b}`.toUpperCase();
  }
  return fallback.toUpperCase();
}

function hexToRgb(hex: string) {
  const n = normalizeHex(hex);
  return {
    r: parseInt(n.slice(1, 3), 16),
    g: parseInt(n.slice(3, 5), 16),
    b: parseInt(n.slice(5, 7), 16),
  };
}

function rgbToHex(r: number, g: number, b: number) {
  return `#${[r, g, b].map((v) => clamp(v).toString(16).padStart(2, '0')).join('')}`.toUpperCase();
}

export function mixHex(a: string, b: string, amountB: number) {
  const left = hexToRgb(a);
  const right = hexToRgb(b);
  const t = Math.min(1, Math.max(0, amountB));
  return rgbToHex(
    left.r + (right.r - left.r) * t,
    left.g + (right.g - left.g) * t,
    left.b + (right.b - left.b) * t
  );
}

export function relativeLuminance(hex: string) {
  const { r, g, b } = hexToRgb(hex);
  const lin = [r, g, b].map((channel) => {
    const c = channel / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}

export function contrastInk(hex: string) {
  return relativeLuminance(hex) > 0.55 ? '#16151A' : '#F7F4EE';
}

function setMeta(name: string, content: string, attr: 'name' | 'property' = 'name') {
  if (!content) return;
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.content = content;
}

export function applyBrandTheme(branding: StorefrontBranding) {
  const root = document.documentElement;
  const primary = normalizeHex(branding.primaryColor, DEFAULT_PRIMARY);
  const accent = normalizeHex(branding.accentColor, DEFAULT_ACCENT);
  const surface = mixHex(primary, '#FFFFFF', 0.94);
  const surface2 = mixHex(primary, '#FFFFFF', 0.88);
  const ink = '#16151A';
  const muted = mixHex(ink, surface, 0.46);
  const border = mixHex(primary, '#E8E2D6', 0.82);
  const accentSoft = mixHex(accent, '#FFFFFF', 0.38);
  const accentDeep = mixHex(accent, '#000000', 0.28);
  const onPrimary = contrastInk(primary);
  const onAccent = contrastInk(accent);
  const heroTone = relativeLuminance(primary) > 0.55 ? 'light' : 'dark';

  root.style.setProperty('--brand-primary', primary);
  root.style.setProperty('--brand-accent', accent);
  root.style.setProperty('--brand-accent-soft', accentSoft);
  root.style.setProperty('--brand-accent-deep', accentDeep);
  root.style.setProperty('--brand-surface', surface);
  root.style.setProperty('--brand-surface-2', surface2);
  root.style.setProperty('--brand-ink', ink);
  root.style.setProperty('--brand-muted', muted);
  root.style.setProperty('--brand-border', border);
  root.style.setProperty('--brand-on-primary', onPrimary);
  root.style.setProperty('--brand-on-accent', onAccent);
  root.style.setProperty('--gold-solid', accent);
  root.style.setProperty('--color-gold', accent);
  root.style.setProperty('--color-gold-mid', accent);
  root.style.setProperty('--color-gold-light', accentSoft);
  root.style.setProperty('--color-gold-deep', accentDeep);
  root.style.setProperty('--bg-ivory', surface);
  root.style.setProperty('--bg-beige', surface2);
  root.style.setProperty('--bg-obsidian', primary);
  root.style.setProperty('--text-charcoal', ink);
  root.style.setProperty('--text-muted', muted);
  root.style.setProperty('--border-warm', border);
  root.style.setProperty(
    '--gold-gradient',
    `linear-gradient(135deg, ${accentSoft} 0%, ${accent} 52%, ${accentDeep} 100%)`
  );
  root.dataset.heroTone = heroTone;
  root.style.backgroundColor = surface;
  document.body.style.backgroundColor = surface;
  document.body.style.color = ink;

  const title = branding.metaTitle || branding.brandName || 'Storefront';
  const description =
    branding.metaDescription ||
    branding.tagline ||
    `${branding.brandName} physician-guided wellness programs.`;
  document.title = title;
  setMeta('description', description);
  setMeta('og:title', title, 'property');
  setMeta('og:description', description, 'property');

  const favicon = resolveAssetUrl(branding.faviconUrl || branding.logoUrl);
  if (favicon) {
    let link = document.querySelector<HTMLLinkElement>("link[rel='icon']");
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.href = favicon;
  }
}

export function readPreviewBrandOverrides(): Partial<StorefrontBranding> {
  const params = new URLSearchParams(window.location.search);
  if (params.get('preview') !== '1' && sessionStorage.getItem('storefront_preview') !== '1') {
    return {};
  }
  const overrides: Partial<StorefrontBranding> = {};
  const brandName = params.get('bn');
  const tagline = params.get('tag');
  const primaryColor = params.get('pc');
  const accentColor = params.get('ac');
  const logoUrl = params.get('logo');
  if (brandName) overrides.brandName = brandName;
  if (tagline) overrides.tagline = tagline;
  if (primaryColor) overrides.primaryColor = normalizeHex(primaryColor, DEFAULT_PRIMARY);
  if (accentColor) overrides.accentColor = normalizeHex(accentColor, DEFAULT_ACCENT);
  if (logoUrl) overrides.logoUrl = logoUrl;
  if (Object.keys(overrides).length) {
    sessionStorage.setItem('storefront_preview_brand', JSON.stringify(overrides));
    return overrides;
  }
  try {
    return JSON.parse(sessionStorage.getItem('storefront_preview_brand') || '{}') as Partial<StorefrontBranding>;
  } catch {
    return {};
  }
}
