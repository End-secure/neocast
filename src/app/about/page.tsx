'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Award, Users, Target, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 opacity-30">
          <Image
            src="/images/about/banner-about.webp"
            alt="About Banner"
            fill
            className="object-cover"
          />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Welcome to{' '}
              <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
                Neocast Alloys Pvt Ltd
              </span>
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed max-w-4xl mx-auto">
              Your trusted partner in precision steel casting, delivering world-class investment casting solutions 
              with cutting-edge technology and uncompromising quality standards.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold text-slate-900 mb-6">
                  Excellence in Investment Casting
                </h2>
                <div className="space-y-6 mb-8">
                  <p className="text-lg text-slate-600 leading-relaxed">
                    <strong>Neocast Alloys Pvt. Ltd.</strong> is a premier steel casting foundry strategically located 
                    near Junagadh in Gujarat, India's highly industrialized western state. Established in 2020, 
                    we have rapidly emerged as a one-stop solution provider with state-of-the-art infrastructure 
                    for all your investment casting requirements.
                  </p>
                  
                  <p className="text-lg text-slate-600 leading-relaxed">
                    Our team of highly qualified and experienced experts delivers quality castings that meet 
                    and exceed customer specifications. We currently hold prestigious certifications including 
                    <strong> ISO 9001:2015</strong> and <strong>PED 2014/68/EU - AD2000 WO</strong>, 
                    demonstrating our commitment to international quality standards.
                  </p>
                  
                  <p className="text-lg text-slate-600 leading-relaxed">
                    With comprehensive in-house facilities for critical processes including Heat Treatment, 
                    Destructive & Non-Destructive Testing (RT, DP, MT, UT), and our state-of-the-art infrastructure, 
                    NCAPL is positioned to achieve various national and international certifications including 
                    IBR, NORSOK, CE, ABS, DNV-GL, and more.
                  </p>
                </div>
                
                <Link href="/process">
                <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-4 text-lg font-semibold">
                  Our Process
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                </Link>
              </div>
              <div className="relative">
                <div className="relative w-full h-96 rounded-3xl overflow-hidden shadow-2xl">
                  <Image
                    src="/images/about/about-img.webp"
                    alt="About Neocast Alloys"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl flex items-center justify-center shadow-xl">
                  <div className="text-center text-white">
                    <div className="text-2xl font-bold">6+</div>
                    <div className="text-sm">Years</div>
                </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-24 bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-slate-900 mb-6">Our Mission & Vision</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Driving innovation and excellence in steel casting to build a sustainable future.
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
              <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-orange-500/25">
                  <div className="relative w-12 h-12">
                    <Image
                      src="/images/about/mission.webp"
                      alt="Our Mission"
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h3>
                <ul className="text-slate-600 leading-relaxed space-y-3">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    To develop long-term business relations with our customers
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Poised to be a Global Investment Casting Manufacturer
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    To grow steadily and become profitable gradually
                  </li>
                </ul>
              </div>
              
              <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-500/25">
                  <div className="relative w-12 h-12">
                    <Image
                      src="/images/about/vision.webp"
                      alt="Our Vision"
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h3>
                <div className="text-slate-600 leading-relaxed space-y-4">
                  <p>
                    We shall strive to supply world-class quality products meeting customer's technical 
                    requirements within decided time frame. We shall achieve our goals through excellent 
                    teamwork, good work practices, and technological innovation meeting all prevailing 
                    technical & legal standards.
                  </p>
                  <p>
                    To manufacture castings meeting customer's technical & quality related requirements 
                    with least possible internal rejection. To meet customer's time delivery schedule to 
                    maximum extent. To steadily develop business in domestic as well as international customers.
                  </p>
                </div>
              </div>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="bg-white rounded-3xl p-6 shadow-lg text-center">
                <div className="relative w-16 h-16 mx-auto mb-4">
                  <Image
                    src="/images/about/abt-1.webp"
                    alt="Years of Excellence"
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="text-3xl font-bold text-orange-600 mb-2">6+</div>
                <div className="text-slate-600">Years of Excellence</div>
              </div>
              
              <div className="bg-white rounded-3xl p-6 shadow-lg text-center">
                <div className="relative w-16 h-16 mx-auto mb-4">
                  <Image
                    src="/images/about/abt-2.webp"
                    alt="Global Customers"
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="text-3xl font-bold text-blue-600 mb-2">369+</div>
                <div className="text-slate-600">Global Customers</div>
              </div>
              
              <div className="bg-white rounded-3xl p-6 shadow-lg text-center">
                <div className="relative w-16 h-16 mx-auto mb-4">
                  <Award className="w-16 h-16 text-green-600 mx-auto mb-4" />
                </div>
                <div className="text-3xl font-bold text-green-600 mb-2">100%</div>
                <div className="text-slate-600">Quality Assured</div>
              </div>
              
              <div className="bg-white rounded-3xl p-6 shadow-lg text-center">
                <div className="relative w-16 h-16 mx-auto mb-4">
                  <CheckCircle className="w-16 h-16 text-purple-600 mx-auto mb-4" />
                </div>
                <div className="text-3xl font-bold text-purple-600 mb-2">24/7</div>
                <div className="text-slate-600">Support</div>
              </div>
            </div>
          </div>
                </div>
      </section>

      {/* Certifications & Facilities */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-slate-900 mb-6">Certifications & Facilities</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Our commitment to quality is backed by international certifications and comprehensive testing facilities.
                </p>
              </div>
              
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Certifications */}
              <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-3xl p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-6">Current Certifications</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 p-4 bg-white rounded-2xl shadow-sm">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                      <Award className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">ISO 9001:2015</h4>
                      <p className="text-sm text-slate-600">Quality Management System</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 p-4 bg-white rounded-2xl shadow-sm">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">PED 2014/68/EU</h4>
                      <p className="text-sm text-slate-600">Pressure Equipment Directive</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 p-4 bg-white rounded-2xl shadow-sm">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                      <Target className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">AD2000 WO</h4>
                      <p className="text-sm text-slate-600">German Pressure Vessel Code</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Testing Facilities */}
              <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-3xl p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-6">In-House Testing Facilities</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 p-4 bg-white rounded-2xl shadow-sm">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                      <span className="text-white font-bold text-sm">HT</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">Heat Treatment</h4>
                      <p className="text-sm text-slate-600">Critical process control</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 p-4 bg-white rounded-2xl shadow-sm">
                    <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center">
                      <span className="text-white font-bold text-sm">RT</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">Radiographic Testing</h4>
                      <p className="text-sm text-slate-600">Non-destructive examination</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 p-4 bg-white rounded-2xl shadow-sm">
                    <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl flex items-center justify-center">
                      <span className="text-white font-bold text-sm">UT</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">Ultrasonic Testing</h4>
                      <p className="text-sm text-slate-600">Advanced flaw detection</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 p-4 bg-white rounded-2xl shadow-sm">
                    <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center">
                      <span className="text-white font-bold text-sm">MT</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">Magnetic Particle Testing</h4>
                      <p className="text-sm text-slate-600">Surface crack detection</p>
                </div>
              </div>
            </div>
              </div>
            </div>
            
            
          </div>
        </div>
      </section>

    
    </div>
  );
}
