export interface Project {
  id: string;
  number: string;
  name: string;
  category: 'Client' | 'Personal' | 'Concept' | string;
  description?: string;
  liveUrl?: string;
  hidden?: boolean;
  col1Image1: string;
  col1Image2: string;
  col2Image: string;
}

export interface PricingPackage {
  id: string;
  name: string;
  startingPrice: number;
  description: string;
  features: string[];
  isPopular?: boolean;
  ctaText?: string;
  ctaLink?: string;
}

export interface Enquiry {
  id?: string;
  fullName: string;
  email: string;
  company?: string;
  phone?: string;
  country?: string;
  websiteType: string[];
  budget: string;
  launchDate?: string;
  projectDescription: string;
  existingWebsite?: string;
  preferredContact: string;
  agreedToContact: boolean;
  status?: 'new' | 'contacted' | 'qualified' | 'won' | 'closed';
  submittedAt?: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface AboutSectionData {
  heading: string;
  paragraph: string;
  moonIconUrl: string;
  object3DUrl: string;
  legoIconUrl: string;
  group3DUrl: string;
}

export interface HeroSectionData {
  navLinks: { label: string; href: string }[];
  heading: string;
  subtext: string;
  portraitUrl: string;
  contactButtonText: string;
  headingFontSizeDesktop?: number;
  headingFontSizeMobile?: number;
  lineHeight?: number;
  letterSpacing?: number;
  textAlign?: 'left' | 'center' | 'right';
}

export interface SocialLink {
  id: string;
  name: string;
  url: string;
}

export interface ContactDetails {
  email: string;
  location: string;
  availability: string;
}

export interface SEOSettings {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  faviconUrl: string;
}

export interface SiteConfig {
  siteName: string;
  logoText: string;
  hero: HeroSectionData;
  marqueeGifs: string[];
  about: AboutSectionData;
  services: ServiceItem[];
  projects: Project[];
  pricing?: PricingPackage[];
  contactDetails: ContactDetails;
  socialLinks: SocialLink[];
  seo: SEOSettings;
  primaryColor: string;
  backgroundColor: string;
}
