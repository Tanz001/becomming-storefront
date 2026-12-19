import { create } from 'zustand';
import type { CategoryTile, Product, StorefrontBranding } from '../types';
import { fetchPublicStorefront, mapStorefrontProducts } from '../api/storefront';
import { applyBrandTheme, readPreviewBrandOverrides } from '../utils/brandTheme';
import { useStore } from './useStore';

interface TenantState {
  status: 'idle' | 'loading' | 'ready' | 'error';
  error: string;
  affiliateId: string;
  code: string;
  branding: StorefrontBranding | null;
  products: Product[];
  categories: CategoryTile[];
  load: () => Promise<void>;
}

const fallbackBrand: StorefrontBranding = {
  brandName: 'Partner store',
  tagline: '',
  logoUrl: '',
  faviconUrl: '',
  primaryColor: '#0B0B10',
  accentColor: '#F5A623',
  supportEmail: '',
  subdomain: '',
  customDomain: '',
  isPublished: false,
  metaTitle: '',
  metaDescription: '',
};

export const useTenant = create<TenantState>((set) => ({
  status: 'idle',
  error: '',
  affiliateId: '',
  code: '',
  branding: null,
  products: [],
  categories: [],
  load: async () => {
    set({ status: 'loading', error: '' });
    try {
      const payload = await fetchPublicStorefront();
      const branding = { ...payload.branding, ...readPreviewBrandOverrides() };
      const mapped = mapStorefrontProducts({ ...payload, branding });
      applyBrandTheme(branding);
      const prevTenant = useStore.getState().tenantId;
      if (prevTenant && prevTenant !== payload.affiliateId) {
        useStore.getState().clearCart();
        useStore.setState({ wishlist: [], promoCode: null });
      }
      useStore.getState().setTenantId(payload.affiliateId);
      set({
        status: 'ready',
        affiliateId: payload.affiliateId,
        code: payload.code,
        branding,
        products: mapped.products,
        categories: mapped.categories,
      });
    } catch (err) {
      document.title = 'Storefront unavailable';
      set({
        status: 'error',
        error: err instanceof Error ? err.message : 'Storefront unavailable',
        branding: fallbackBrand,
        products: [],
        categories: [],
      });
    }

  },
}));

export function useBrand() {
  return useTenant((s) => s.branding);
}

export function useCatalogProducts() {
  return useTenant((s) => s.products);
}

export function useCatalogCategories() {
  return useTenant((s) => s.categories);
}
