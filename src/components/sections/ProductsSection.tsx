'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Wrench, Droplets, Settings, Cog, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const products = [
  {
    name: "Steel Plant Components",
    description: "High-precision components for steel manufacturing facilities",
    image: "/images/home/home products/prod1.webp",
    href: "/products/steel-plant-components",
    gradient: "from-blue-500 to-blue-600",
    features: ["High Temperature Resistance", "Corrosion Resistant", "Precision Machined"],
    isClickable: true
  },
  {
    name: "Industrial Pump Components", 
    description: "Durable components for industrial pumping systems",
    image: "/images/home/home products/prod2.webp",
    href: "/products/pump-components",
    gradient: "from-cyan-500 to-cyan-600",
    features: ["High Pressure Rating", "Long Service Life", "Easy Maintenance"],
    isClickable: true
  },
  {
    name: "Industrial Valve Components",
    description: "Precision valve components for industrial applications",
    image: "/images/home/home products/prod3.webp",
    href: "/products/valve-components",
    gradient: "from-green-500 to-green-600",
    features: ["Precise Control", "Leak-Proof Design", "Custom Configurations"],
    isClickable: true
  },
  {
    name: "General Engineering",
    description: "Versatile components for diverse engineering applications",
    image: "/images/home/home products/prod4.webp",
    href: "/products/general-engineering",
    gradient: "from-purple-500 to-purple-600",
    features: ["Multi-Purpose Design", "Cost Effective", "Quick Delivery"],
    isClickable: true
  },
  {
    name: "Advanced Manufacturing",
    description: "Cutting-edge manufacturing capabilities",
    image: "/images/home/home products/prod5.webp",
    href: null,
    gradient: "from-indigo-500 to-indigo-600",
    features: ["Innovative Technology", "Superior Quality", "Custom Solutions"],
    isClickable: false
  },
  {
    name: "Specialized Solutions",
    description: "Tailored solutions for unique requirements",
    image: "/images/home/home products/prod6.webp",
    href: null,
    gradient: "from-teal-500 to-teal-600",
    features: ["Expert Craftsmanship", "Precision Engineering", "Reliable Performance"],
    isClickable: false
  }
];

export const ProductsSection: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-slate-50 to-slate-100 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f97316' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat'
        }}></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-orange-100 border border-orange-200 rounded-full text-orange-600 text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4 mr-2" />
            Our Product Portfolio
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
            Engineering{' '}
            <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
              Excellence
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Cutting-edge steel casting solutions engineered to meet the most demanding industrial requirements
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {products.map((product, index) => {
            const CardContent = () => (
              <>
                {/* Background Image */}
                <div className="absolute inset-0">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20"></div>
                </div>
                
                {/* Content Overlay */}
                <div className="relative z-10 h-full flex flex-col justify-end p-8">
                  <div className="space-y-4">
                    <h3 className="text-3xl font-bold text-white group-hover:text-orange-400 transition-colors duration-300">
                      {product.name}
                    </h3>
                    
                    {/* Features as Tags */}
                    <div className="flex flex-wrap gap-2">
                      {product.features.map((feature, idx) => (
                        <span key={idx} className="px-3 py-1 bg-orange-500/20 backdrop-blur-sm rounded-full text-xs text-orange-200 border border-orange-400/30">
                          {feature}
                        </span>
                      ))}
                    </div>
                    
                    {/* CTA */}
                    {product.isClickable ? (
                      <div className="flex items-center text-white group-hover:text-orange-400 transition-colors duration-300">
                        <span className="font-semibold">Explore Details</span>
                        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                      </div>
                    ) : (
                      <div className="flex items-center text-white/80">
                        <span className="font-semibold">Manufacturing Excellence</span>
                        <Sparkles className="ml-2 w-4 h-4" />
                      </div>
                    )}
                  </div>
                </div>
              </>
            );

            return product.isClickable && product.href ? (
              <Link
                key={product.name}
                href={product.href}
                className="group relative h-96 rounded-3xl overflow-hidden hover:scale-105 transition-all duration-500 hover:-translate-y-2 shadow-2xl cursor-pointer"
              >
                <CardContent />
              </Link>
            ) : (
              <div
                key={product.name}
                className="group relative h-96 rounded-3xl overflow-hidden hover:scale-105 transition-all duration-500 hover:-translate-y-2 shadow-2xl"
              >
                <CardContent />
              </div>
            );
          })}
        </div>

        
      </div>
    </section>
  );
};
