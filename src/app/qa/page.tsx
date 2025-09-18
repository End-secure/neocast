import React from 'react';
import Image from 'next/image';
import { Award, Shield, CheckCircle, Target, Users, Zap, Microscope, Thermometer, Activity, Gauge, TestTube, Camera, Wrench } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const certifications = [
  {
    name: "ISO 9001:2015",
    description: "Quality Management System",
    icon: <Award className="w-8 h-8" />,
    gradient: "from-blue-500 to-blue-600"
  },
  {
    name: "PED Certificate", 
    description: "Pressure Equipment Directive",
    icon: <Shield className="w-8 h-8" />,
    gradient: "from-green-500 to-green-600"
  }
];

const materialGrades = [
  { category: "Carbon Steel", grades: "WCB, WCC, LCB, LCC" },
  { category: "Low Alloyed Steel", grades: "WC6, WC9, CA12, CA12A" },
  { category: "Martensitic Steel", grades: "CA15, CA40, CA6NM" },
  { category: "Heat Resistant Steel", grades: "HF, HH, HI, HK, HD" },
  { category: "Austenitic Stainless Steel", grades: "CFS, CF8M, CF3, CF3M, CF8C, CF10, CK20, CH20, CN7M, CG8M, CG3M" },
  { category: "Austenitic Duplex Stainless Steel", grades: "CD4MCU, CG6MMN, CG3MN, CK3M CuN" },
  { category: "Super Duplex Stainless Steel", grades: "Gr.4A, Gr.5A, Gr.6A" },
  { category: "Nickel Based Super Alloys", grades: "CY40, CW6MC, CW12MW, CX2MW, Cu5MCuc, 50Cr50Ni" },
  { category: "Copper Based Alloys", grades: "M-31-1, Gun Metal, AB2, PB2" }
];

const ndtFacilities = [
  {
    name: "Radiography Testing",
    description: "RT Film Digitizer with Ir-192 & Co-60 and X-Ray sources",
    icon: <Camera className="w-6 h-6" />,
    details: "Radiography Enclosures with provision of Ir-192 & Co-60 and X-Ray sources with necessary support facility"
  },
  {
    name: "Liquid Penetrant Testing",
    description: "Complete setup for surface defect detection",
    icon: <TestTube className="w-6 h-6" />,
    details: "Liquid Penetrant testing setup for comprehensive surface inspection"
  },
  {
    name: "Magnetic Particle Testing",
    description: "Advanced MPT setup with De-magnetizer",
    icon: <Activity className="w-6 h-6" />,
    details: "Magnetic Particle Testing Test bench Setup with De-magnetizer (Capacity: Combined Field: 4000Am p Circular, 7.5 KAT Longitudinal)"
  },
  {
    name: "Ultrasonic Testing",
    description: "Modsonic Make - Da-Vinci Alpha equipment",
    icon: <Gauge className="w-6 h-6" />,
    details: "Ultrasonic Testing equipment with all necessary probes and calibration probes"
  }
];

const laboratoryEquipment = [
  {
    name: "Spectrometer",
    description: "Bruker Quantron - Columbus 06, Base: Fe, Ni",
    icon: <Microscope className="w-6 h-6" />
  },
  {
    name: "Universal Testing Machine",
    description: "100k N (FIE) with Digital Extensometer",
    icon: <Wrench className="w-6 h-6" />
  },
  {
    name: "Impact Testing Machine",
    description: "30 Joules (FIE)",
    icon: <Zap className="w-6 h-6" />
  },
  {
    name: "Hardness Testing Machine",
    description: "Brinell & Rockwell (FIE make)",
    icon: <Target className="w-6 h-6" />
  },
  {
    name: "Metallurgical Microscope",
    description: "With Camera-Computer interface",
    icon: <Microscope className="w-6 h-6" />
  }
];

const qualityTests = [
  {
    name: "Spectrometer Testing",
    description: "SPECTROMAXx for precise material composition analysis",
    image: "/images/qa/qa1.webp"
  },
  {
    name: "Mechanical Testing",
    description: "Comprehensive mechanical property evaluation",
    image: "/images/qa/qa2.webp"
  },
  {
    name: "Impact & Hardness Testing",
    description: "Advanced impact and hardness measurement",
    image: "/images/qa/qa3.webp"
  },
  {
    name: "Radiography Testing",
    description: "Non-destructive internal defect detection",
    image: "/images/qa/qa4.webp"
  },
  {
    name: "Micro Structure Examination",
    description: "Detailed metallurgical analysis",
    image: "/images/qa/qa5.webp"
  },
  {
    name: "Hydro Static Pressure Test",
    description: "Pressure resistance validation",
    image: "/images/qa/qa6.webp"
  },
  {
    name: "Corrosion Test",
    description: "Environmental resistance testing",
    image: "/images/qa/qa7.webp"
  },
  {
    name: "Radiation Check Meter",
    description: "Safety and compliance verification",
    image: "/images/qa/qa8.webp"
  },
  {
    name: "Sand Testing Analysis",
    description: "Mould quality and permeability testing",
    image: "/images/qa/qa9.webp"
  },
  {
    name: "NDT Testing",
    description: "Non-destructive testing protocols",
    image: "/images/qa/qa10.webp"
  },
  {
    name: "Surface Roughness Testing",
    description: "Precision surface finish measurement",
    image: "/images/qa/qa11.webp"
  }
];

const qualityFeatures = [
  {
    title: "Material Testing",
    description: "Comprehensive testing of raw materials and finished products",
    icon: <CheckCircle className="w-6 h-6" />
  },
  {
    title: "Dimensional Inspection",
    description: "Precision measurement and verification of component dimensions",
    icon: <Target className="w-6 h-6" />
  },
  {
    title: "Surface Quality",
    description: "Thorough inspection of surface finish and integrity",
    icon: <Shield className="w-6 h-6" />
  },
  {
    title: "Performance Testing",
    description: "Rigorous testing under various operating conditions",
    icon: <Zap className="w-6 h-6" />
  }
];

export default function QAPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 opacity-30">
          <Image
            src="/images/qa/banner-qa.webp"
            alt="Quality Assurance Banner"
            fill
            className="object-cover"
          />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Quality{' '}
              <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
                Assurance
              </span>
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Delivering uncompromised quality with superior value through rigorous testing and certification.
            </p>
          </div>
        </div>
      </section>

      {/* Quality Overview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold text-slate-900 mb-6">
                  Excellence in Every Component
                </h2>
                <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                  Our quality assurance system ensures that every steel casting component meets the highest 
                  industry standards. We believe in delivering uncompromised quality with superior value.
                </p>
                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                  Our systems and practices are certified by internationally recognized certification bodies, 
                  ensuring that we meet the highest industry standards. Our product assemblies are backed by 
                  our guarantee of customer satisfaction.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-orange-500 mb-2">100%</div>
                    <div className="text-slate-600">Quality Tested</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-orange-500 mb-2">0</div>
                    <div className="text-slate-600">Defect Rate</div>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-slate-100 to-slate-200 rounded-3xl h-96 flex items-center justify-center">
                <div className="text-center">
                  <Award className="w-24 h-24 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-slate-700 mb-2">Quality Excellence</h3>
                  <p className="text-slate-500">Certified Manufacturing Process</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24 bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-slate-900 mb-6">Our Certifications</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Internationally recognized certifications that validate our commitment to quality and excellence.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* ISO 9001:2015 Certificate */}
              <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group">
                <div className="relative h-64 bg-gradient-to-br from-blue-50 to-blue-100">
                  <Image
                    src="/images/certificate/certi1.webp"
                    alt="ISO 9001:2015 Certificate"
                    fill
                    className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center text-white mb-6">
                    <Award className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">ISO 9001:2015</h3>
                  <p className="text-slate-600 leading-relaxed mb-4">Quality Management System</p>
                  <div className="flex items-center text-sm text-blue-600 font-semibold">
                    <Shield className="w-4 h-4 mr-2" />
                    Internationally Recognized
                  </div>
                </div>
              </div>

              {/* PED Certificate */}
              <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group">
                <div className="relative h-64 bg-gradient-to-br from-green-50 to-green-100">
                  <Image
                    src="/images/certificate/certi2.webp"
                    alt="PED Certificate"
                    fill
                    className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center text-white mb-6">
                    <Shield className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">PED Certificate</h3>
                  <p className="text-slate-600 leading-relaxed mb-4">Pressure Equipment Directive</p>
                  <div className="flex items-center text-sm text-green-600 font-semibold">
                    <Target className="w-4 h-4 mr-2" />
                    European Standard
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Capabilities */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-slate-900 mb-6">Technical Capabilities</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                We pour different grades of Ferrous & Non Ferrous metals with precision and expertise.
              </p>
            </div>

            <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-orange-200">
                      <th className="text-left py-6 px-6 text-lg font-bold text-slate-900 bg-gradient-to-r from-orange-50 to-orange-100 rounded-tl-xl">
                        <div className="flex items-center">
                          <Wrench className="w-5 h-5 mr-3 text-orange-600" />
                          Material Category
                        </div>
                      </th>
                      <th className="text-left py-6 px-6 text-lg font-bold text-slate-900 bg-gradient-to-r from-orange-50 to-orange-100 rounded-tr-xl">
                        <div className="flex items-center">
                          <Target className="w-5 h-5 mr-3 text-orange-600" />
                          Available Grades
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {materialGrades.map((material, index) => (
                      <tr key={material.category} className={`border-b border-slate-100 hover:bg-orange-50 transition-colors duration-200 ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}>
                        <td className="py-5 px-6 font-semibold text-slate-800 group">
                          <div className="flex items-center">
                            <div className="w-2 h-2 bg-orange-500 rounded-full mr-3 group-hover:scale-150 transition-transform duration-200"></div>
                            {material.category}
                          </div>
                        </td>
                        <td className="py-5 px-6 text-slate-600">
                          <div className="flex flex-wrap gap-2">
                            {material.grades.split(', ').map((grade, gradeIndex) => (
                              <span key={gradeIndex} className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium hover:bg-orange-200 transition-colors duration-200">
                                {grade}
                              </span>
                            ))}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {/* Summary Stats */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-4 bg-white rounded-2xl shadow-sm">
                  <div className="text-3xl font-bold text-orange-600 mb-2">9</div>
                  <div className="text-slate-600 font-medium">Material Categories</div>
                </div>
                <div className="text-center p-4 bg-white rounded-2xl shadow-sm">
                  <div className="text-3xl font-bold text-orange-600 mb-2">50+</div>
                  <div className="text-slate-600 font-medium">Available Grades</div>
                </div>
                <div className="text-center p-4 bg-white rounded-2xl shadow-sm">
                  <div className="text-3xl font-bold text-orange-600 mb-2">100%</div>
                  <div className="text-slate-600 font-medium">Quality Assured</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NDT Facilities */}
      <section className="py-24 bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-slate-900 mb-6">Non-destructive Testing Facilities</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                NCAPL has all necessary in-house Non-Destructive Testing (NDT) facility and in-house expertise for critical quality control process.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {ndtFacilities.map((facility, index) => (
                <div key={facility.name} className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-3 group">
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                      {facility.icon}
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-orange-600">#{String(index + 1).padStart(2, '0')}</div>
                      <div className="text-sm text-slate-500">NDT Method</div>
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-orange-600 transition-colors duration-300">
                    {facility.name}
                  </h3>
                  
                  <p className="text-slate-600 leading-relaxed mb-4">{facility.description}</p>
                  
                  <div className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-2xl p-4 mb-4">
                    <p className="text-sm text-slate-700 italic font-medium">{facility.details}</p>
                  </div>
                  
                  <div className="flex items-center text-sm text-orange-600 font-semibold">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    In-House Expertise Available
                  </div>
                </div>
              ))}
            </div>

            {/* NDT Summary */}
            <div className="mt-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-3xl p-8 text-white">
              <div className="text-center">
                <h3 className="text-3xl font-bold mb-4">Complete NDT Solutions</h3>
                <p className="text-xl mb-6 opacity-90">
                  All testing methods performed by certified professionals with state-of-the-art equipment
                </p>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold mb-2">4</div>
                    <div className="text-orange-100">NDT Methods</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold mb-2">100%</div>
                    <div className="text-orange-100">In-House</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold mb-2">24/7</div>
                    <div className="text-orange-100">Availability</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold mb-2">0</div>
                    <div className="text-orange-100">Defects Passed</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Laboratory Equipment */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-slate-900 mb-6">Heat Treatment & Laboratory Setup</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Well equipped laboratory setup with advanced testing equipment for comprehensive quality assurance.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {laboratoryEquipment.map((equipment, index) => (
                <div key={equipment.name} className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-3 group">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                      {equipment.icon}
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-orange-600">#{String(index + 1).padStart(2, '0')}</div>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-orange-600 transition-colors duration-300">
                    {equipment.name}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">{equipment.description}</p>
                  <div className="mt-4 flex items-center text-sm text-orange-600 font-semibold">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Certified Equipment
                  </div>
                </div>
              ))}
            </div>

            {/* Sand Lab Equipment */}
            <div className="mt-16 bg-gradient-to-br from-slate-50 to-slate-100 rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-slate-900 mb-4">Sand Lab Equipment</h3>
                <p className="text-lg text-slate-600">Specialized equipment for mould quality and permeability testing</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center group">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Microscope className="w-8 h-8" />
                  </div>
                  <h4 className="font-semibold text-slate-900 mb-2 group-hover:text-orange-600 transition-colors duration-300">Sand Sieving Analyzer</h4>
                  <p className="text-sm text-slate-600">Particle size analysis</p>
                </div>
                <div className="text-center group">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Target className="w-8 h-8" />
                  </div>
                  <h4 className="font-semibold text-slate-900 mb-2 group-hover:text-orange-600 transition-colors duration-300">Mould/Core Hardness Tester</h4>
                  <p className="text-sm text-slate-600">Hardness measurement</p>
                </div>
                <div className="text-center group">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Wrench className="w-8 h-8" />
                  </div>
                  <h4 className="font-semibold text-slate-900 mb-2 group-hover:text-orange-600 transition-colors duration-300">Universal Strength Tester</h4>
                  <p className="text-sm text-slate-600">Compressive strength</p>
                </div>
                <div className="text-center group">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Gauge className="w-8 h-8" />
                  </div>
                  <h4 className="font-semibold text-slate-900 mb-2 group-hover:text-orange-600 transition-colors duration-300">Permeability Tester</h4>
                  <p className="text-sm text-slate-600">Air permeability</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Testing Methods */}
      <section className="py-24 bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-slate-900 mb-6">Quality Testing Methods</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Comprehensive testing protocols ensure every component meets the highest industry standards.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {qualityTests.map((test, index) => (
                <div key={test.name} className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group">
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={test.image}
                      alt={test.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    
                    {/* Text Overlay (Always Visible) */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                      <h3 className="text-lg font-bold text-white mb-1">{test.name}</h3>
                      <p className="text-sm text-white/90 leading-relaxed">{test.description}</p>
                    </div>
                    
                    {/* Certified Badge */}
                    <div className="absolute top-4 right-4">
                      <div className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Certified
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

     

     
    </div>
  );
}
