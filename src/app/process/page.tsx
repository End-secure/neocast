import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const processSteps = [
  {
    step: "1",
    title: "Tolling and Pattern Making",
    image: "/images/process/process1.webp"
  },
  {
    step: "2", 
    title: "Pattern Assembly",
    image: "/images/process/process2.webp"
  },
  {
    step: "3",
    title: "Dipping & Coating",
    image: "/images/process/process3.webp"
  },
  {
    step: "4",
    title: "De-Waxing & Firing",
    image: "/images/process/process4.webp"
  },
  {
    step: "5",
    title: "Casting",
    image: "/images/process/process5.webp"
  },
  {
    step: "6",
    title: "Knockout",
    image: "/images/process/process6.webp"
  },
  {
    step: "7",
    title: "Finishing",
    image: "/images/process/process7.webp"
  },
  {
    step: "8",
    title: "Testing & Inspection",
    image: "/images/process/process8.webp"
  },
  {
    step: "9",
    title: "Packing & Shipping",
    image: "/images/process/process9.webp"
  }
];

export default function ProcessPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 opacity-30">
          <Image
            src="/images/process/banner-process.webp"
            alt="Process Banner"
            fill
            className="object-cover"
          />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Our{' '}
              <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
                Process
              </span>
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              From concept to completion, discover how we deliver precision steel casting solutions
            </p>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-slate-900 mb-6">Manufacturing Excellence</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Our systematic approach ensures consistent quality and optimal performance in every component we produce.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {processSteps.map((step, index) => (
                <div key={step.step} className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                  <div className="relative h-64">
                    <Image
                      src={step.image}
                      alt={step.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                        {step.step}
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process Excellence */}
      <section className="py-24 bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-slate-900 mb-6">Manufacturing Excellence</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Our systematic approach ensures consistent quality and optimal performance in every component we produce.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-6">
                  <span className="text-2xl font-bold">1</span>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Precision Engineering</h3>
                <p className="text-slate-600 leading-relaxed">
                  Advanced pattern making and assembly techniques ensure dimensional accuracy and consistency.
                </p>
              </div>

              <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-6">
                  <span className="text-2xl font-bold">2</span>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Advanced Casting</h3>
                <p className="text-slate-600 leading-relaxed">
                  State-of-the-art casting processes deliver superior metallurgical properties and surface finish.
                </p>
              </div>

              <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-6">
                  <span className="text-2xl font-bold">3</span>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Quality Delivery</h3>
                <p className="text-slate-600 leading-relaxed">
                  Rigorous finishing and packaging ensure products meet the highest standards before delivery.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

     
    </div>
  );
}
