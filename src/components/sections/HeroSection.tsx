'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Sparkles, Shield, Zap } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const bannerImages = [
  "/images/home/banner-bg1.webp",
  "/images/home/banner-bg2.webp", 
  "/images/home/banner-bg3.webp"
];

export const HeroSection: React.FC = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === bannerImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background Image Carousel */}
      <div className="absolute inset-0">
        {bannerImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentImageIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Image
              src={image}
              alt={`Steel Casting Manufacturing ${index + 1}`}
              fill
              className="object-cover"
              priority={index === 0}
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-slate-800/70 to-slate-900/80"></div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-400/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-orange-300/5 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f97316' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat'
        }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center">
        <div className="container mx-auto px-4 py-20 pt-10">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              
              {/* Left Content */}
              <div className="space-y-8">
                {/* Badge */}
                <div className="inline-flex items-center px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full text-orange-400 text-sm font-medium">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Industry Leading Steel Casting
                </div>

                {/* Main Heading */}
                <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
                  Precision{' '}
                  <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
                    Steel Casting
                  </span>
                  <br />
                  Excellence
                </h1>

                {/* Subtitle */}
                <p className="text-xl text-slate-300 leading-relaxed max-w-lg">
                  Transforming industries with cutting-edge steel casting technology, 
                  delivering superior quality components that power the world's most demanding applications.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/about">
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-4 text-lg font-semibold shadow-2xl shadow-orange-500/25"
                    >
                      Explore more
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </Link>
                  
                  
                </div>

                {/* Trust Indicators */}
                <div className="flex items-center space-x-8 pt-8">
                  <div className="flex items-center space-x-2 text-slate-400">
                    <Shield className="w-5 h-5" />
                    <span className="text-sm">ISO Certified</span>
                  </div>
                  <div className="flex items-center space-x-2 text-slate-400">
                    <Zap className="w-5 h-5" />
                    <span className="text-sm">Fast Delivery</span>
                  </div>
                </div>
              </div>

              {/* Right Content - Stats Cards */}
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300">
                    <div className="text-4xl font-bold text-orange-400 mb-2">6+</div>
                    <div className="text-slate-300 text-sm">Years of Excellence</div>
                  </div>
                  <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300">
                    <div className="text-4xl font-bold text-orange-400 mb-2">369+</div>
                    <div className="text-slate-300 text-sm">Global Customers</div>
                  </div>
                  <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300">
                    <div className="text-4xl font-bold text-orange-400 mb-2">100%</div>
                    <div className="text-slate-300 text-sm">Quality Assured</div>
                  </div>
                  <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300">
                    <div className="text-4xl font-bold text-orange-400 mb-2">24/7</div>
                    <div className="text-slate-300 text-sm">Support</div>
                  </div>
                </div>

                {/* Feature Highlights */}
                <div className="bg-gradient-to-r from-orange-500/10 to-orange-600/10 border border-orange-500/20 rounded-2xl p-6">
                  <h3 className="text-white font-semibold mb-4">Why Choose Neocast?</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 text-slate-300 text-sm">
                      <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                      <span>Advanced Manufacturing Technology</span>
                    </div>
                    <div className="flex items-center space-x-3 text-slate-300 text-sm">
                      <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                      <span>Eco-Friendly Production Process</span>
                    </div>
                    <div className="flex items-center space-x-3 text-slate-300 text-sm">
                      <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                      <span>Competitive Pricing & Fast Delivery</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Carousel Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex space-x-3 mb-4">
          {bannerImages.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentImageIndex 
                  ? 'bg-orange-500 scale-125' 
                  : 'bg-white/50 hover:bg-white/70'
              }`}
              onClick={() => setCurrentImageIndex(index)}
            />
          ))}
        </div>
        
        {/* Scroll Indicator */}
        <div className="animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};
