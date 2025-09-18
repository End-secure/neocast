import React from 'react';
import Link from 'next/link';
import { Wrench, Droplets, Settings, Cog, ArrowRight, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const products = [
  {
    name: "Steel Plant Components",
    description: "High-precision components for steel manufacturing facilities",
    icon: <Wrench className="w-8 h-8" />,
    href: "/products/steel-plant-components",
    gradient: "from-blue-500 to-blue-600",
    features: ["High Temperature Resistance", "Corrosion Resistant", "Precision Machined", "Custom Specifications"]
  },
  {
    name: "Industrial Pump Components", 
    description: "Durable components for industrial pumping systems",
    icon: <Droplets className="w-8 h-8" />,
    href: "/products/pump-components",
    gradient: "from-cyan-500 to-cyan-600",
    features: ["High Pressure Rating", "Long Service Life", "Easy Maintenance", "Energy Efficient"]
  },
  {
    name: "Industrial Valve Components",
    description: "Precision valve components for industrial applications",
    icon: <Settings className="w-8 h-8" />,
    href: "/products/valve-components",
    gradient: "from-green-500 to-green-600",
    features: ["Precise Control", "Leak-Proof Design", "Custom Configurations", "Reliable Performance"]
  },
  {
    name: "General Engineering",
    description: "Versatile components for diverse engineering applications",
    icon: <Cog className="w-8 h-8" />,
    href: "/products/general-engineering",
    gradient: "from-purple-500 to-purple-600",
    features: ["Multi-Purpose Design", "Cost Effective", "Quick Delivery", "Flexible Solutions"]
  }
];

export default function ProductsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-400/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Our{' '}
              <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
                Products
              </span>
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Cutting-edge steel casting solutions engineered to meet the most demanding industrial requirements
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-24 bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-slate-900 mb-6">Product Categories</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Explore our comprehensive range of steel casting solutions designed for various industries
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {products.map((product, index) => (
                <div
                  key={product.name}
                  className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-slate-200/50"
                >
                  {/* Gradient Background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient} opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity duration-500`}></div>
                  
                  {/* Icon */}
                  <div className={`w-16 h-16 bg-gradient-to-br ${product.gradient} rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    {product.icon}
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-orange-600 transition-colors duration-300">
                    {product.name}
                  </h3>
                  <p className="text-slate-600 mb-6 leading-relaxed">
                    {product.description}
                  </p>
                  
                  {/* Features */}
                  <div className="space-y-3 mb-8">
                    {product.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-3 text-slate-600">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  {/* CTA */}
                  <Link href={product.href}>
                    <Button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-3 text-lg font-semibold">
                      View Details
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-white mb-6">
              Need Custom Solutions?
            </h2>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              Our engineering team can design and manufacture custom steel casting components 
              tailored to your specific requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-4 text-lg font-semibold">
                Request Quote
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button variant="outline" className="border-2 border-white/20 text-white hover:bg-white/10 px-8 py-4 text-lg font-semibold">
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
