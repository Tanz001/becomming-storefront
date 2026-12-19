export type CategoryId = string;

export type BillingPlan = 'monthly' | 'quarterly';

export type VialVariant = 'obsidian' | 'ivory' | 'amber' | 'frosted' | 'charcoal-dropper' | 'cream-jar';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'popular';

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  categoryLabel: string;
  subtitle: string;
  description: string;
  monthlyPrice: number;
  rating: number;
  reviewCount: number;
  rxRequired: boolean;
  dosageForm: string;
  featuredRank: number;
  popularityScore: number;
  vialVariant: VialVariant;
  accentLabel: string;
  photoUrl?: string;
  highlights: string[];
  whatsIncluded: string[];
  howItWorks: string[];
  faqs: ProductFaq[];
  tag?: string;
}

export interface CategoryTile {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  programCount: number;
  imageUrl?: string;
  vialVariant: VialVariant;
  tone: 'dark' | 'warm';
}

export interface CartItem {
  productId: string;
  plan: BillingPlan;
  quantity: number;
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  items: Array<{
    productId: string;
    name: string;
    categoryLabel: string;
    plan: BillingPlan;
    quantity: number;
    unitPrice: number;
    vialVariant: VialVariant;
    photoUrl?: string;
  }>;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  promoCode: string | null;
  customer: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    apt?: string;
    city: string;
    state: string;
    zip: string;
  };
  paymentLast4: string;
  paymentMethod?: 'paypal' | 'card';
  paypalOrderId?: string;
  affiliateId?: string;
  brandName?: string;
}

export interface StorefrontBranding {
  brandName: string;
  tagline: string;
  logoUrl: string;
  faviconUrl: string;
  primaryColor: string;
  accentColor: string;
  supportEmail: string;
  subdomain: string;
  customDomain: string;
  isPublished: boolean;
  metaTitle: string;
  metaDescription: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant?: 'default' | 'success' | 'danger';
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  program: string;
  quote: string;
  duration: string;
  rating: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
