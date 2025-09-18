import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Mail, Facebook, MessageCircle } from 'lucide-react';
import { COMPANY_INFO, SOCIAL_LINKS } from '@/lib/constants';
import { ScrollToTop } from '@/components/ui/ScrollToTop';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <>
      {/* Scroll to Top Button */}
      <ScrollToTop />

      <footer className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
        {/* Footer Background */}
        <div className="absolute inset-0 opacity-70">
          <Image
            src="/images/footer/footer-bg.webp"
            alt="Footer Background"
            fill
            className="object-cover"
          />
        </div>
        
        {/* Main Footer Content */}
        <div className="container mx-auto px-4 py-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="relative w-32 h-16">
                  <Image
                    src="/images/logo/foot-logo.webp"
                    alt="Neocast Alloys Logo"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
              <p className="text-slate-200 text-sm leading-relaxed">
                With world's modern and latest technology, and advanced facilities managed by highly experienced, skilled staff, Neocast is redefining the industry source as efficient, eco-friendly, flexible, technically superior and economically competitive.
              </p>
            </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-orange-400">Quick Links</h4>
            <nav className="space-y-2">
              <Link href="/" className="block text-slate-200 hover:text-orange-400 transition-colors duration-200">
                Home
              </Link>
              <Link href="/about" className="block text-slate-200 hover:text-orange-400 transition-colors duration-200">
                About Us
              </Link>
              <Link href="/process" className="block text-slate-200 hover:text-orange-400 transition-colors duration-200">
                Process
              </Link>
              <Link href="/qa" className="block text-slate-200 hover:text-orange-400 transition-colors duration-200">
                Quality Assurance
              </Link>
              <Link href="/contact" className="block text-slate-200 hover:text-orange-400 transition-colors duration-200">
                Contact Us
              </Link>
            </nav>
          </div>

          {/* Products */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-orange-400">Our Products</h4>
            <nav className="space-y-2">
              <Link href="/products/steel-plant-components" className="block text-slate-200 hover:text-orange-400 transition-colors duration-200">
                Steel Plant Components
              </Link>
              <Link href="/products/pump-components" className="block text-slate-200 hover:text-orange-400 transition-colors duration-200">
                Industrial Pump Components
              </Link>
              <Link href="/products/valve-components" className="block text-slate-200 hover:text-orange-400 transition-colors duration-200">
                Industrial Valve Components
              </Link>
              <Link href="/products/general-engineering" className="block text-slate-200 hover:text-orange-400 transition-colors duration-200">
                General Engineering Industry
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-orange-400">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="relative w-5 h-5 mt-0.5 flex-shrink-0">
                  <Image
                    src="/images/footer/address.webp"
                    alt="Address Icon"
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="text-slate-200 text-sm">
                  <p>{COMPANY_INFO.address.full}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="relative w-5 h-5 flex-shrink-0">
                  <Image
                    src="/images/footer/phone.webp"
                    alt="Phone Icon"
                    fill
                    className="object-contain"
                  />
                </div>
                <a 
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="text-slate-200 hover:text-orange-400 transition-colors duration-200"
                >
                  {COMPANY_INFO.phone}
                </a>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="relative w-5 h-5 flex-shrink-0">
                  <Image
                    src="/images/footer/email.webp"
                    alt="Email Icon"
                    fill
                    className="object-contain"
                  />
                </div>
                <a 
                  href={`mailto:${COMPANY_INFO.email.info}`}
                  className="text-slate-200 hover:text-orange-400 transition-colors duration-200"
                >
                  {COMPANY_INFO.email.info}
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4 pt-4">
              <a
                href={SOCIAL_LINKS.facebook}
                className="p-2 bg-primary-500 rounded-full hover:bg-primary-600 transition-colors duration-200"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href={SOCIAL_LINKS.whatsapp}
                className="p-2 bg-green-500 rounded-full hover:bg-green-600 transition-colors duration-200"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

    
      </div>

      {/* Bottom Bar */}
      <div className="bg-slate-950 py-4 relative z-10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
            <p className="text-slate-300 text-sm">
              Copyright © {currentYear} {COMPANY_INFO.name}, All Rights Reserved
            </p>
            <div className="flex items-center space-x-6 text-sm">
             
              <a 
                href="https://endsecure.in/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-orange-400 transition-colors duration-200 cursor-pointer"
              >
                Designed by Endsecure
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
    </>
  );
};
