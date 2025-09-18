'use client';

import React, { useEffect, useState } from 'react';
import { Award, Users, Clock, Shield } from 'lucide-react';
import { STATS } from '@/lib/constants';

interface StatItemProps {
  icon: React.ReactNode;
  value: number;
  label: string;
  suffix?: string;
}

const StatItem: React.FC<StatItemProps> = ({ icon, value, label, suffix = '' }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      const increment = value / 50;
      const interval = setInterval(() => {
        setCount(prev => {
          if (prev >= value) {
            clearInterval(interval);
            return value;
          }
          return Math.min(prev + increment, value);
        });
      }, 30);
    }, 500);

    return () => clearTimeout(timer);
  }, [value]);

  return (
    <div className="text-center group relative">
      <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-slate-200/50">
        {/* Icon */}
        <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-orange-500/25">
          {icon}
        </div>
        
        {/* Value */}
        <div className="text-5xl md:text-6xl font-bold text-slate-900 mb-3 group-hover:text-orange-600 transition-colors duration-300">
          {Math.floor(count)}{suffix}
        </div>
        
        {/* Label */}
        <div className="text-lg text-slate-600 font-medium leading-relaxed">{label}</div>
        
        {/* Decorative Element */}
        <div className="absolute top-4 right-4 w-2 h-2 bg-orange-400 rounded-full opacity-60"></div>
      </div>
    </div>
  );
};

export const StatsSection: React.FC = () => {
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
            Our Achievements
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
            Trusted by{' '}
            <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
              Industry Leaders
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Measurable results that demonstrate our commitment to excellence and customer satisfaction
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <StatItem
            icon={<Award className="w-10 h-10 text-white" />}
            value={STATS.yearsExperience}
            label="Years of Experienced Leadership"
            suffix="+"
          />
          <StatItem
            icon={<Users className="w-10 h-10 text-white" />}
            value={STATS.customersServed}
            label="Customers Served Globally"
            suffix="+"
          />
          <StatItem
            icon={<Clock className="w-10 h-10 text-white" />}
            value={100}
            label="On-Time Delivery Rate"
            suffix="%"
          />
          <StatItem
            icon={<Shield className="w-10 h-10 text-white" />}
            value={100}
            label="Quality Assurance"
            suffix="%"
          />
        </div>
      </div>
    </section>
  );
};
