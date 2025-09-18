'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Phone, Mail, Home, Users, Package, Cog, Shield, Briefcase, MessageCircle, ChevronDown } from 'lucide-react';
import { NAVIGATION, COMPANY_INFO } from '@/lib/constants';
import { MobileMenu } from './MobileMenu';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Function to get icon for navigation item
  const getNavIcon = (name: string) => {
    switch (name.toLowerCase()) {
      case 'home':
        return <Home className="w-4 h-4" />;
      case 'about us':
        return <Users className="w-4 h-4" />;
      case 'products':
        return <Package className="w-4 h-4" />;
      case 'process':
        return <Cog className="w-4 h-4" />;
      case 'qa':
        return <Shield className="w-4 h-4" />;
      case 'careers':
        return <Briefcase className="w-4 h-4" />;
      case 'contact us':
        return <MessageCircle className="w-4 h-4" />;
      default:
        return null;
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white py-3 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f97316' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2 hover:text-orange-300 transition-colors duration-200">
                <Phone className="w-4 h-4" />
                <a href={`tel:${COMPANY_INFO.phone.replace(/\s/g, '')}`} className="hover:underline">
                  {COMPANY_INFO.phone}
                </a>
              </div>
              <div className="flex items-center space-x-2 hover:text-orange-300 transition-colors duration-200">
                <Mail className="w-4 h-4" />
                <a href={`mailto:${COMPANY_INFO.email.info}`} className="hover:underline">
                  {COMPANY_INFO.email.info}
                </a>
              </div>
            </div>
            <div className="hidden md:block">
              <span className="text-orange-300 font-medium">{COMPANY_INFO.tagline}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white shadow-xl border-b border-gray-100'
            : 'bg-white bg-opacity-95 backdrop-blur-md border-b border-gray-50'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center group">
              <div className="relative w-40 h-10 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/images/logo/neocast-logo.png"
                  alt="Neocast Alloys Logo"
                  fill
                  className="object-contain"
                />
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-2 ml-auto">
              {NAVIGATION.map((item) => (
                <div key={item.name} className="relative group">
                  {item.submenu ? (
                    <button
                      type="button"
                      className="flex items-center space-x-2 text-secondary-700 hover:text-orange-600 font-medium text-sm transition-all duration-300 py-3 px-4 rounded-lg hover:bg-gradient-to-r hover:from-orange-50 hover:to-orange-100 relative overflow-hidden group focus:outline-none"
                      tabIndex={0}
                      aria-haspopup="true"
                      aria-expanded="false"
                      // Prevent navigation for main Products button
                      onClick={e => e.preventDefault()}
                    >
                      {/* Icon */}
                      <span className="transition-transform duration-300 group-hover:scale-110">
                        {getNavIcon(item.name)}
                      </span>
                      {/* Text */}
                      <span className="relative z-10">{item.name}</span>
                      {/* Chevron for dropdown */}
                      <ChevronDown className="w-3 h-3 transition-transform duration-300 group-hover:rotate-180" />
                      {/* Animated underline */}
                      <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-orange-500 to-orange-600 transition-all duration-300 group-hover:w-full"></div>
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      className="flex items-center space-x-2 text-secondary-700 hover:text-orange-600 font-medium text-sm transition-all duration-300 py-3 px-4 rounded-lg hover:bg-gradient-to-r hover:from-orange-50 hover:to-orange-100 relative overflow-hidden group"
                    >
                      <span className="transition-transform duration-300 group-hover:scale-110">
                        {getNavIcon(item.name)}
                      </span>
                      <span className="relative z-10">{item.name}</span>
                      <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-orange-500 to-orange-600 transition-all duration-300 group-hover:w-full"></div>
                    </Link>
                  )}
                  {/* Enhanced Dropdown for Products */}
                  {item.submenu && (
                    <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 transform translate-y-4 group-hover:translate-y-0">
                      <div className="py-4">
                        <div className="px-4 pb-2 mb-2 border-b border-gray-100">
                          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Our Products</h3>
                        </div>
                        {item.submenu.map((subItem, index) => (
                          <Link
                            key={subItem.name}
                            href={subItem.href}
                            className="flex items-center space-x-3 px-6 py-3 text-sm text-secondary-700 hover:bg-gradient-to-r hover:from-orange-50 hover:to-orange-100 hover:text-orange-600 transition-all duration-200 font-medium group/submenu"
                          >
                            <div className="w-2 h-2 bg-orange-200 rounded-full transition-all duration-200 group-hover/submenu:bg-orange-500 group-hover/submenu:scale-125"></div>
                            <span>{subItem.name}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-3 text-secondary-700 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-all duration-300 hover:scale-105"
              aria-label="Toggle mobile menu"
            >
              <div className="relative w-6 h-6">
                <Menu 
                  className={`absolute inset-0 w-6 h-6 transition-all duration-300 ${
                    isMobileMenuOpen ? 'opacity-0 rotate-90' : 'opacity-100 rotate-0'
                  }`} 
                />
                <X 
                  className={`absolute inset-0 w-6 h-6 transition-all duration-300 ${
                    isMobileMenuOpen ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-90'
                  }`} 
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
};
