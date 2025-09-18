'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { MapPin, Phone, Mail, Clock, Send, X } from 'lucide-react';
import { ContactForm } from '@/components/sections/ContactForm';
import { COMPANY_INFO } from '@/lib/constants';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';

// Contact Modal Component
const ContactModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    onClose();
    // Reset form
    setFormData({
      name: '',
      email: '',
      mobile: '',
      subject: '',
      message: ''
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Blur Background */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-md"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-slate-200 px-8 py-6 rounded-t-3xl z-10">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Contact Us</h2>
              <p className="text-slate-600 mt-1">Fill the contact form and we will contact you shortly</p>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors duration-200 hover:scale-105"
            >
              <X className="w-5 h-5 text-slate-600" />
            </button>
          </div>
        </div>

        {/* Scrollable Form */}
        <div className="overflow-y-auto max-h-[calc(90vh-120px)]">
          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            {/* Name */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                Name *
              </label>
              <Input
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder="Enter your full name"
                className="w-full"
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                Email *
              </label>
              <Input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder="Enter your email address"
                className="w-full"
              />
            </div>

            {/* Mobile */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                Mobile *
              </label>
              <Input
                name="mobile"
                type="tel"
                value={formData.mobile}
                onChange={handleInputChange}
                required
                placeholder="Enter your mobile number"
                className="w-full"
              />
            </div>

            {/* Subject */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                Subject *
              </label>
              <Input
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                required
                placeholder="Enter the subject of your inquiry"
                className="w-full"
              />
            </div>

            {/* Message */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                Message *
              </label>
              <Textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                placeholder="Tell us about your requirements or any questions you have..."
                rows={4}
                className="w-full resize-none"
              />
            </div>

            {/* Submit Button */}
            <div className="flex gap-4 pt-6 border-t border-slate-200">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="flex-1 py-3 text-slate-700 border-slate-300 hover:bg-slate-50"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 py-3 font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Submit
                  </>
                )}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default function ContactPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 opacity-30">
          <Image
            src="/images/footer/banner-contact.webp"
            alt="Contact Banner"
            fill
            className="object-cover"
          />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Contact{' '}
              <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
                Us
              </span>
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed mb-8">
              Ready to discuss your steel casting requirements? Get in touch with our expert team today.
            </p>
            <Button 
              onClick={openModal}
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Send Message
              <Send className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Information Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-slate-900 mb-6">Get in touch with us</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                If you have any questions, please reach out to our team. We are always happy to help.
              </p>
            </div>

            {/* Contact Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {/* Address Card */}
              <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-6">
                    <MapPin className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">Registered Office</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Survey No - 138, Plot No 4,5 Neo Park, Near Choki Dhar, Junagadh - Rajkot NH-27, Choki. 362315, Junagadh (Gujarat) - 362315
                  </p>
                </div>
              </div>

              {/* Phone Card */}
              <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-6">
                    <Phone className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">Phone</h3>
                  <a 
                    href="tel:+918780434094"
                    className="text-slate-600 hover:text-orange-600 transition-colors duration-200 text-lg font-medium"
                  >
                    +91 87804 34094
                  </a>
                </div>
              </div>

              {/* Email Card */}
              <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-6">
                    <Mail className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">Email</h3>
                  <div className="space-y-2">
                    <a 
                      href="mailto:info@neocastalloys.com"
                      className="block text-slate-600 hover:text-orange-600 transition-colors duration-200"
                    >
                      info@neocastalloys.com
                    </a>
                    <a 
                      href="mailto:mkt@neocastalloys.com"
                      className="block text-slate-600 hover:text-orange-600 transition-colors duration-200"
                    >
                      mkt@neocastalloys.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Hours & Location Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              {/* Business Hours */}
              <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-3xl p-8 shadow-lg">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-6">
                    <Clock className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">Business Hours</h3>
                  <div className="space-y-2">
                    <p className="text-slate-600 font-medium">Monday - Friday</p>
                    <p className="text-orange-600 font-semibold text-lg">9:00 AM - 6:00 PM</p>
                    <p className="text-slate-500 text-sm">Saturday: 9:00 AM - 1:00 PM</p>
                    <p className="text-slate-500 text-sm">Sunday: Closed</p>
                  </div>
                </div>
              </div>

              {/* Location Info */}
              <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-3xl p-8 shadow-lg">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-6">
                    <MapPin className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">Company Location</h3>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="font-semibold text-slate-700">Nearest Airport:</span>
                      <span className="text-slate-600 ml-2">approx 80 kms</span>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-700">Nearest Railway Station:</span>
                      <span className="text-slate-600 ml-2">approx 15 kms</span>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-700">Nearest Bus Station:</span>
                      <span className="text-slate-600 ml-2">approx 16 kms</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      
    

      {/* Contact Modal */}
      <ContactModal 
        isOpen={isModalOpen} 
        onClose={closeModal} 
      />
    </div>
  );
}
