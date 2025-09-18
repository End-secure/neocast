'use client';

import React from 'react';
import Image from 'next/image';
import { Award, Shield, CheckCircle } from 'lucide-react';

const certifications = [
  {
    id: 1,
    name: "Quality Management System",
    image: "/images/certificate/certi1.webp",
    description: "Internationally recognized certification"
  },
  {
    id: 2,
    name: "Environmental Management System",
    image: "/images/certificate/certi2.webp",
    description: "Industry standard compliance"
  }
];

const qualityFeatures = [
  "Internationally recognized certification bodies",
  "Highest industry standards compliance",
  "Customer satisfaction guarantee",
  "Fast and responsive service",
  "Uncompromised quality delivery"
];

export const CertificationsSection: React.FC = () => {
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
            <Award className="w-4 h-4 mr-2" />
            Quality Certifications
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
            Delivering{' '}
            <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
              Quality
            </span>
            <br />
            with Superior Value
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Our systems and practices are certified by internationally recognized certification bodies, 
            ensuring that we meet the highest industry standards.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Certifications Display */}
          <div className="space-y-8">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center justify-center">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mr-3 shadow-lg shadow-orange-500/25">
                  <Award className="w-6 h-6 text-white" />
                </div>
                Our Certifications
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Internationally recognized certifications that demonstrate our commitment to quality and excellence.
              </p>
            </div>
            
            <div className="flex justify-center gap-6">
              {certifications.map((cert, index) => (
                <div key={cert.id} className="group relative">
                  <div className="relative w-64 h-80 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                    <Image
                      src={cert.image}
                      alt={cert.name}
                      fill
                      className="object-contain group-hover:scale-105 transition-transform duration-300"
                      priority={index === 0}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quality Features */}
          <div className="space-y-8">
            <div className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-slate-200/50">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mr-3 shadow-lg shadow-orange-500/25">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Quality Assurance
                </h3>
              </div>
              <p className="text-slate-600 leading-relaxed mb-6">
                Our product assemblies are backed by our guarantee of customer satisfaction. 
                We make doing business easy, with fast, responsive service.
              </p>

              <div className="space-y-3 mb-6">
                {qualityFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 bg-slate-50 rounded-xl hover:bg-orange-50 transition-colors duration-300">
                    <div className="w-6 h-6 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-slate-700 text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Quality Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl border border-orange-200">
                  <div className="text-2xl font-bold text-orange-600 mb-1">100%</div>
                  <div className="text-slate-700 text-sm">Quality Assured</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl border border-orange-200">
                  <div className="text-2xl font-bold text-orange-600 mb-1">24/7</div>
                  <div className="text-slate-700 text-sm">Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
