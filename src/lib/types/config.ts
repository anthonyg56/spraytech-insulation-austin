export interface SiteConfig {
  business: BusinessConfig;
  services: ServiceConfig[];
  reviews: ReviewConfig[];
  faqs: FAQConfig[];
  seo: SEOConfig;
  social: SocialConfig;
  leads: LeadConfig;
}

export interface BusinessConfig {
  name: string;
  tagline: string;
  description: string;
  phone: string;
  email: string;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
  coordinates: {
    lat: number;
    lng: number;
  };
  hours: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
  serviceAreas: string[];
  yearEstablished: number;
  license?: string;
  insurance?: string;
}

export interface ServiceConfig {
  slug: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  icon: string;
  features: string[];
  priceRange?: string;
}

export interface ReviewConfig {
  author: string;
  rating: number;
  text: string;
  date: string;
  service?: string;
  location?: string;
  verified?: boolean;
}

export interface FAQConfig {
  question: string;
  answer: string;
  category?: string;
}

export interface SEOConfig {
  titleTemplate: string;
  defaultTitle: string;
  defaultDescription: string;
  keywords: string[];
  ogImage: string;
  twitterHandle?: string;
}

export interface SocialConfig {
  facebook?: string;
  instagram?: string;
  twitter?: string;
  linkedin?: string;
  yelp?: string;
  google?: string;
}

export interface LeadConfig {
  notificationEmail: string;
  sendConfirmation: boolean;
  webhookUrl?: string;
}
