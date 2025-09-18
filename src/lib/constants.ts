// Company Information
export const COMPANY_INFO = {
  name: "Neocast Alloys Pvt. Ltd.",
  tagline: "Quality, Commitment & Trust",
  email: {
    info: "info@neocastalloys.com",
    marketing: "mkt@neocastalloys.com"
  },
  phone: "+91 - 87804 34094",
  address: {
    full: "Survey No - 138, Plot No 4,5 Neo Park, Near Choki Dhar, Junagadh - Rajkot NH-27, Choki. 362315, Junagadh (Gujarat) - 362315",
    city: "Junagadh",
    state: "Gujarat",
    pincode: "362315"
  },
  location: {
    airport: "80 kms",
    railway: "15 kms", 
    bus: "16 kms"
  }
};

// Statistics
export const STATS = {
  yearsExperience: 6,
  customersServed: 369
};

// Navigation Menu
export const NAVIGATION = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { 
    name: "Products", 
    href: "/products",
    submenu: [
      { name: "Steel Plant Components", href: "/products/steel-plant-components" },
      { name: "Industrial Pump Components", href: "/products/pump-components" },
      { name: "Industrial Valve Components", href: "/products/valve-components" },
      { name: "General Engineering Industry", href: "/products/general-engineering" }
    ]
  },
  { name: "Process", href: "/process" },
  { name: "QA", href: "/qa" },
  { name: "Careers", href: "/careers" },
  { name: "Contact Us", href: "/contact" }
];

// Industries We Serve
export const INDUSTRIES = [
  { name: "Valve", image: "/images/industries/valve-industry.jpg" },
  { name: "Automotive", image: "/images/industries/automotive-industry.jpg" },
  { name: "Engineering", image: "/images/industries/engineering-industry.jpg" },
  { name: "Defence", image: "/images/industries/defence-industry.jpg" },
  { name: "Medical", image: "/images/industries/medical-industry.jpg" },
  { name: "Pump", image: "/images/industries/pump-industry.jpg" }
];

// Hero Images
export const HERO_IMAGES = [
  "/images/hero/hero-1.svg",
  "/images/hero/hero-2.svg", 
  "/images/hero/hero-3.svg"
];

// Product Categories
export const PRODUCT_CATEGORIES = [
  {
    name: "Steel Plant Components",
    href: "/products/steel-plant-components",
    image: "/images/products/steel-plant-1.jpg",
    description: "High-quality steel plant components for industrial applications"
  },
  {
    name: "Industrial Pump Components", 
    href: "/products/pump-components",
    image: "/images/products/pump-components-1.jpg",
    description: "Durable pump components for various industrial needs"
  },
  {
    name: "Industrial Valve Components",
    href: "/products/valve-components", 
    image: "/images/products/valve-components-1.jpg",
    description: "Precision valve components for industrial systems"
  },
  {
    name: "General Engineering Industry",
    href: "/products/general-engineering",
    image: "/images/products/general-engineering-1.jpg", 
    description: "Versatile engineering components for diverse applications"
  }
];

// Social Media Links
export const SOCIAL_LINKS = {
  facebook: "#",
  whatsapp: "#",
  email: "info@neocastalloys.com",
  phone: "+91-87804-34094"
};
