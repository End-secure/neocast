// Navigation Types
export interface NavigationItem {
  name: string;
  href: string;
  submenu?: NavigationItem[];
}

// Product Types
export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  specifications?: string[];
}

export interface ProductCategory {
  name: string;
  href: string;
  image: string;
  description: string;
}

// Industry Types
export interface Industry {
  name: string;
  image: string;
  description?: string;
}

// Contact Types
export interface ContactForm {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  subject: string;
}

// Company Info Types
export interface CompanyInfo {
  name: string;
  tagline: string;
  email: {
    info: string;
    marketing: string;
  };
  phone: string;
  address: {
    full: string;
    city: string;
    state: string;
    pincode: string;
  };
  location: {
    airport: string;
    railway: string;
    bus: string;
  };
}

// Statistics Types
export interface Stats {
  yearsExperience: number;
  customersServed: number;
}

// Hero Section Types
export interface HeroSlide {
  image: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
}

// Certification Types
export interface Certification {
  id: string;
  name: string;
  image: string;
  description: string;
}

// Office Location Types
export interface OfficeLocation {
  name: string;
  address: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  phone?: string;
  email?: string;
}
