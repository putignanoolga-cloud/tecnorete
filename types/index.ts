export type UserRole = "SUPER_ADMIN" | "ADMIN" | "EDITOR";

export interface SiteSettings {
  name: string;
  tagline: string;
  logo: string;
  favicon: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  fontHeading: string;
  fontBody: string;
  buttonStyle: "rounded" | "square" | "pill";
  headerStyle: "transparent" | "solid" | "blur";
  footerContent: FooterContent;
  socialLinks: SocialLink[];
  contactInfo: ContactInfo;
}

export interface FooterContent {
  description: string;
  copyright: string;
  columns: FooterColumn[];
}

export interface FooterColumn {
  title: string;
  links: { label: string; url: string }[];
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  address: string;
  hours: string;
  mapsEmbed: string;
}

// Section types
export type SectionType =
  | "hero"
  | "features"
  | "about"
  | "products"
  | "testimonials"
  | "gallery"
  | "contact_cta"
  | "text"
  | "image"
  | "video"
  | "faq"
  | "team"
  | "stats"
  | "cta"
  | "timeline"
  | "pricing";

export interface HeroContent {
  backgroundType: "image" | "video" | "gradient";
  backgroundUrl: string;
  overlay: boolean;
  overlayOpacity: number;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaUrl: string;
  ctaSecondaryText?: string;
  ctaSecondaryUrl?: string;
  align: "left" | "center" | "right";
}

export interface FeaturesContent {
  title: string;
  subtitle: string;
  items: {
    icon: string;
    title: string;
    description: string;
    color?: string;
  }[];
  columns: 2 | 3 | 4;
}

export interface AboutContent {
  title: string;
  subtitle: string;
  text: string;
  image: string;
  imageAlt: string;
  imagePosition: "left" | "right";
  ctaText: string;
  ctaUrl: string;
  stats: { value: string; label: string }[];
}

export interface ProductsContent {
  title: string;
  subtitle: string;
  category?: string;
  limit: number;
  showPrice: boolean;
  showButton: boolean;
  buttonText: string;
  featured: boolean;
}

export interface TestimonialsContent {
  title: string;
  subtitle: string;
  items: {
    name: string;
    role: string;
    company: string;
    text: string;
    image: string;
    rating: number;
  }[];
}

export interface GalleryContent {
  title: string;
  subtitle: string;
  items: { url: string; alt: string; type: "image" | "video" }[];
  columns: 2 | 3 | 4;
  lightbox: boolean;
}

export interface ContactCTAContent {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaUrl: string;
  backgroundType: "color" | "image" | "gradient";
  backgroundColor: string;
  backgroundImage: string;
}

export interface TextContent {
  title: string;
  body: string;
  align: "left" | "center" | "right";
}

export interface FAQContent {
  title: string;
  subtitle: string;
  items: { question: string; answer: string }[];
}

export interface TeamContent {
  title: string;
  subtitle: string;
  members: {
    name: string;
    role: string;
    bio: string;
    image: string;
    social: { platform: string; url: string }[];
  }[];
}

export interface StatsContent {
  title: string;
  items: { value: string; label: string; icon: string }[];
}

export interface PricingContent {
  title: string;
  subtitle: string;
  plans: {
    name: string;
    price: string;
    period: string;
    description: string;
    features: string[];
    highlighted: boolean;
    ctaText: string;
    ctaUrl: string;
  }[];
}

export interface TimelineContent {
  title: string;
  subtitle: string;
  events: { year: string; title: string; description: string; image?: string }[];
}

export interface SectionData {
  id: string;
  type: SectionType;
  title?: string;
  content: Record<string, unknown>;
  order: number;
  visible: boolean;
  pageId: string;
}

export interface PageData {
  id: string;
  title: string;
  slug: string;
  description?: string;
  published: boolean;
  isSystem: boolean;
  metaTitle?: string;
  metaDesc?: string;
  metaKeywords?: string;
  ogImage?: string;
  sections: SectionData[];
}

export interface ProductData {
  id: string;
  name: string;
  slug: string;
  description?: string;
  price: number;
  comparePrice?: number;
  images: string[];
  videos: string[];
  category?: string;
  tags: string[];
  variants: ProductVariant[];
  specs: ProductSpec[];
  featured: boolean;
  published: boolean;
  stock?: number;
  sku?: string;
  metaTitle?: string;
  metaDesc?: string;
  metaKeywords?: string;
}

export interface ProductVariant {
  name: string;
  options: string[];
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface MediaItem {
  id: string;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  url: string;
  folder: string;
  alt?: string;
  width?: number;
  height?: number;
  createdAt: string;
}
