'use client';

import React from 'react';
import Image from 'next/image';
import { Building2, Car, Cog, Shield, Heart, Droplets, Globe, Users } from 'lucide-react';

const industries = [
  {
    name: "Valve",
    image: "/images/product/industry/indus1.webp",
    description: "Precision valve components",
    gradient: "from-blue-500 to-blue-600",
    applications: ["Control Systems", "Safety Valves", "Regulation"]
  },
  {
    name: "Automotive",
    image: "/images/product/industry/indus2.webp",
    description: "Automotive components",
    gradient: "from-red-500 to-red-600",
    applications: ["Engine Parts", "Transmission", "Brake Systems"]
  },
  {
    name: "Engineering",
    image: "/images/product/industry/indus3.webp",
    description: "General engineering solutions",
    gradient: "from-green-500 to-green-600",
    applications: ["Machinery", "Equipment", "Tools"]
  },
  {
    name: "Defence",
    image: "/images/product/industry/indus4.webp",
    description: "Defence applications",
    gradient: "from-gray-500 to-gray-600",
    applications: ["Military Equipment", "Security Systems", "Aerospace"]
  },
  {
    name: "Medical",
    image: "/images/product/industry/indus5.webp",
    description: "Medical device components",
    gradient: "from-pink-500 to-pink-600",
    applications: ["Surgical Tools", "Diagnostic Equipment", "Implants"]
  },
  {
    name: "Pump",
    image: "/images/product/industry/indus6.webp",
    description: "Pump system components",
    gradient: "from-cyan-500 to-cyan-600",
    applications: ["Water Systems", "Oil & Gas", "Chemical Processing"]
  }
];

export const IndustriesSection: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-orange-400/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full text-orange-400 text-sm font-medium mb-6">
            <Globe className="w-4 h-4 mr-2" />
            Global Industry Presence
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Empowering{' '}
            <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
              Industries
            </span>
            <br />
            Worldwide
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Trusted by leading companies across diverse sectors, delivering precision-engineered solutions that drive innovation and excellence.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {industries.map((industry, index) => (
            <div
              key={industry.name}
              className="group relative h-80 rounded-3xl overflow-hidden hover:scale-105 transition-all duration-500 hover:-translate-y-2 shadow-2xl"
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <Image
                  src={industry.image}
                  alt={industry.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20"></div>
              </div>
              
              {/* Content Overlay */}
              <div className="relative z-10 h-full flex flex-col justify-end p-8">
                <div className="space-y-4">
                  <h3 className="text-3xl font-bold text-white group-hover:text-orange-400 transition-colors duration-300">
                    {industry.name}
                  </h3>
                  <p className="text-slate-200 text-lg leading-relaxed">
                    {industry.description}
                  </p>
                  
                  {/* Applications */}
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-orange-400 mb-2">Key Applications:</h4>
                    <div className="flex flex-wrap gap-2">
                      {industry.applications.map((app, idx) => (
                        <span key={idx} className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs text-white border border-white/30">
                          {app}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        
      </div>
    </section>
  );
};
