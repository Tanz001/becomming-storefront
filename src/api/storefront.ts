import type { CategoryTile, Product, StorefrontBranding, VialVariant } from '../types';

const API_BASE = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '') || 'http://localhost:4000';

export interface PublicStorefrontPayload {
  affiliateId: string;
  code: string;
  branding: StorefrontBranding;
  products: Array<{
    id: string;
    slug: string;
    name: string;
    category: string;
    categoryLabel: string;
    subtitle: string;
    description: string;
    monthlyPrice: number;
    imageUrl: string;
    pharmacyName: string | null;
    dosageForm: string;
    featuredRank: number;
    vialVariant: VialVariant;
  }>;
}

export function apiBase() {
  return API_BASE;
}

export function resolveAssetUrl(url?: string | null) {
  if (!url) return '';
  if (/^https?:\/\//i.test(url) || url.startsWith('data:')) return url;
  if (url.startsWith('/assets/')) return `${API_BASE}${url}`;
  return url;
}

function isLocalDemoHost(hostname: string) {
  return hostname === 'localhost' || hostname === '127.0.0.1';
}

export function persistStorefrontSession() {
  const params = new URLSearchParams(window.location.search);
  const fromQuery = (params.get('store') || params.get('affiliate') || '').trim().toLowerCase();
  if (fromQuery) sessionStorage.setItem('storefront_key', fromQuery);
  if (params.get('preview') === '1') sessionStorage.setItem('storefront_preview', '1');
}

export function isPreviewMode() {
  const params = new URLSearchParams(window.location.search);
  return params.get('preview') === '1' || sessionStorage.getItem('storefront_preview') === '1';
}

export function resolveStoreKey() {
  persistStorefrontSession();
  const params = new URLSearchParams(window.location.search);
  const fromQuery = (params.get('store') || params.get('affiliate') || '').trim().toLowerCase();
  const host = window.location.hostname.toLowerCase();

  // Local demo: one storefront app, many affiliates via ?store=
  if (isLocalDemoHost(host)) {
    if (fromQuery) return { subdomain: fromQuery, host: '' };
    const stored = (sessionStorage.getItem('storefront_key') || '').trim().toLowerCase();
    if (stored) return { subdomain: stored, host: '' };
    return { subdomain: 'demoaff', host: '' };
  }

  // Production: the affiliate domain is the shop. Query store is only a staging fallback.
  if (fromQuery) return { subdomain: fromQuery, host: '' };
  return { subdomain: '', host };
}

export async function fetchPublicStorefront(): Promise<PublicStorefrontPayload> {
  const { subdomain, host } = resolveStoreKey();
  const qs = new URLSearchParams();
  if (subdomain) qs.set('store', subdomain);
  if (host) qs.set('host', host);
  if (isPreviewMode()) qs.set('preview', '1');

  const res = await fetch(`${API_BASE}/api/v1/storefronts?${qs.toString()}`);
  const payload = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(payload?.message || 'This storefront is unavailable.');
  }
  return payload.data as PublicStorefrontPayload;
}

const CATEGORY_COPY: Record<string, { eyebrow: string; description: string; tone: 'dark' | 'warm' }> = {
  'weight-management': {
    eyebrow: 'Metabolic Care',
    description: 'Clinician-guided metabolic protocols designed around sustainable change.',
    tone: 'warm',
  },
  'sexual-wellness': {
    eyebrow: 'Confidence & Intimacy',
    description: 'Discreet, physician-reviewed options designed for comfort.',
    tone: 'dark',
  },
  longevity: {
    eyebrow: 'Cellular Health',
    description: 'Forward-thinking protocols supporting energy and healthy aging.',
    tone: 'dark',
  },
};

export function mapStorefrontProducts(payload: PublicStorefrontPayload): {
  products: Product[];
  categories: CategoryTile[];
} {
  const brand = payload.branding.brandName;
  const products: Product[] = payload.products.map((p, index) => ({
    id: p.id,
    slug: p.slug,
    name: p.name,
    category: p.category,
    categoryLabel: p.categoryLabel,
    subtitle: p.subtitle,
    description: p.description,
    monthlyPrice: Number(p.monthlyPrice) || 0,
    rating: 4.8,
    reviewCount: 40 + ((index * 17) % 180),
    rxRequired: true,
    dosageForm: p.dosageForm,
    featuredRank: p.featuredRank || index + 1,
    popularityScore: 90 - index,
    vialVariant: p.vialVariant,
    accentLabel: p.pharmacyName ? `${p.categoryLabel} · ${p.pharmacyName}` : p.categoryLabel,
    photoUrl: resolveAssetUrl(p.imageUrl) || undefined,
    tag: index === 0 ? 'Featured' : undefined,
    highlights: [
      'Licensed U.S. physician review included',
      'Personalized follow-up messaging',
      'Discreet pharmacy fulfillment',
      `Offered through ${brand}`,
    ],
    whatsIncluded: [
      p.name,
      'Online clinical evaluation',
      'Care-team messaging access',
      'Discreet delivery if prescribed',
    ],
    howItWorks: [
      'Choose your program and complete a short intake.',
      'A licensed provider reviews eligibility.',
      'If appropriate, your pharmacy ships discreetly.',
    ],
    faqs: [
      {
        question: 'Do I need a prescription?',
        answer: 'Yes. A licensed clinician reviews your intake before any medication is prescribed.',
      },
      {
        question: 'Who fulfills the order?',
        answer: 'Approved prescriptions are filled by partner pharmacies and shipped discreetly.',
      },
    ],
  }));

  const counts = new Map<string, { label: string; count: number; vial: VialVariant; image?: string }>();
  for (const p of products) {
    const current = counts.get(p.category);
    if (current) current.count += 1;
    else counts.set(p.category, { label: p.categoryLabel, count: 1, vial: p.vialVariant, image: p.photoUrl });
  }

  const categories: CategoryTile[] = Array.from(counts.entries()).map(([id, meta]) => {
    const copy = CATEGORY_COPY[id] || {
      eyebrow: 'Care path',
      description: `${meta.label} programs selected for this storefront.`,
      tone: 'warm' as const,
    };
    return {
      id,
      title: meta.label,
      eyebrow: copy.eyebrow,
      description: copy.description,
      programCount: meta.count,
      imageUrl: meta.image,
      vialVariant: meta.vial,
      tone: copy.tone,
    };
  });

  return { products, categories };
}

export { applyBrandTheme } from '../utils/brandTheme';
