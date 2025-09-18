'use client';

import React from 'react';
import Image from 'next/image';
import { MapPin, Phone, Mail, Clock, Globe } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { COMPANY_INFO } from '@/lib/constants';

export const OfficesSection: React.FC = () => {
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
            <Globe className="w-4 h-4 mr-2" />
            Global Presence
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
            We Are{' '}
            <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
              Global
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Our offices around the world with great work environment, making it better and better with each passing day
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Office Information */}
          <div className="space-y-8">
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-slate-200/50">
              <div className="flex items-start space-x-6 mb-8">
                <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/25 flex-shrink-0">
                  <MapPin className="w-10 h-10 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-bold text-slate-900 mb-3">
                    Main Office
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-lg">
                    {COMPANY_INFO.address.full}
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-center space-x-4 p-4 bg-slate-50 rounded-2xl hover:bg-orange-50 transition-colors duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <a 
                    href={`tel:${COMPANY_INFO.phone}`}
                    className="text-slate-700 hover:text-orange-600 transition-colors duration-200 font-medium text-lg"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
                
                <div className="flex items-center space-x-4 p-4 bg-slate-50 rounded-2xl hover:bg-orange-50 transition-colors duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <a 
                    href={`mailto:${COMPANY_INFO.email.info}`}
                    className="text-slate-700 hover:text-orange-600 transition-colors duration-200 font-medium text-lg"
                  >
                    {COMPANY_INFO.email.info}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Global Map Image */}
          <div className="relative">
            <div className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-slate-200/50">
              <div className="relative h-96 rounded-2xl overflow-hidden">
                <Image
                  src="/images/home/global.webp"
                  alt="Global Presence Map"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                
                {/* Map Overlay Content
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                        <Globe className="w-5 h-5 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900">
                        Global Reach
                      </h3>
                    </div>
                    <p className="text-slate-600 leading-relaxed">
                      Serving customers worldwide with our extensive network of manufacturing facilities and distribution centers.
                    </p>
                  </div>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
