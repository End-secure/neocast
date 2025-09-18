import React from 'react';
import Image from 'next/image';
import { Droplets, CheckCircle, ArrowRight, Star } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const features = [
  "High Pressure Rating up to 1000 PSI",
  "Long Service Life with Minimal Maintenance",
  "Easy Installation and Replacement",
  "Energy Efficient Design",
  "Corrosion Resistant Materials",
  "Custom Configurations Available"
];

const applications = [
  "Water Treatment Systems",
  "Oil & Gas Processing",
  "Chemical Processing Plants",
  "Power Generation Facilities",
  "Mining Operations",
  "Marine Applications"
];

export default function PumpComponentsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 opacity-30">
          <Image
            src="/images/product/pump/banner-pump.webp"
            alt="Pump Components Banner"
            fill
            className="object-cover"
          />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full text-orange-400 text-sm font-medium mb-6">
              <Droplets className="w-4 h-4 mr-2" />
              Industrial Pump Components
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Pump{' '}
              <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
                Components
              </span>
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Durable components for industrial pumping systems, designed for reliability and efficiency in demanding applications.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold text-slate-900 mb-6">
                  Built for Performance
                </h2>
                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                  Our pump components are engineered using advanced materials and precision manufacturing 
                  techniques to deliver exceptional performance, reliability, and longevity in industrial 
                  pumping applications.
                </p>
                <div className="space-y-4">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                      <span className="text-slate-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="relative w-full h-96 rounded-3xl overflow-hidden shadow-2xl">
                  <Image
                    src="/images/product/pump/pump-prod1.webp"
                    alt="Pump Components"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Gallery Section */}
      <section className="py-24 bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-slate-900 mb-6">Our Pump Components</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                High-performance components engineered for industrial pumping systems.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[
                '/images/product/pump/pump-prod1.webp',
                '/images/product/pump/pump-prod2.webp',
                '/images/product/pump/pump-prod3.webp',
                '/images/product/pump/pump-prod4.webp',
                '/images/product/pump/pump-prod5.webp',
                '/images/product/pump/pump-prod6.webp',
              ].map((image, index) => (
                <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                  <div className="relative h-48">
                    <Image
                      src={image}
                      alt={`Pump Component ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-8 text-center">
              <p className="text-slate-600 text-lg">
                Durable pump components designed for reliability and efficiency in demanding industrial applications.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-white mb-6">
              Need Pump Components?
            </h2>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              Get expert advice and competitive pricing for your pump component requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-4 text-lg font-semibold">
                Get Quote
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button variant="outline" className="border-2 border-white/20 text-white hover:bg-white/10 px-8 py-4 text-lg font-semibold">
                Technical Support
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
