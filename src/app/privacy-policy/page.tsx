import React from 'react';

export default function PrivacyPolicyPage() {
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
              Privacy{' '}
              <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
                Policy
              </span>
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Your privacy is important to us. Learn how we collect, use, and protect your information.
            </p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Information We Collect</h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                We collect information you provide directly to us, such as when you create an account, 
                make a purchase, or contact us for support. This may include your name, email address, 
                phone number, and other contact information.
              </p>

              <h2 className="text-3xl font-bold text-slate-900 mb-6">How We Use Your Information</h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                We use the information we collect to provide, maintain, and improve our services, 
                process transactions, communicate with you, and comply with legal obligations.
              </p>

              <h2 className="text-3xl font-bold text-slate-900 mb-6">Information Sharing</h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                We do not sell, trade, or otherwise transfer your personal information to third parties 
                without your consent, except as described in this privacy policy or as required by law.
              </p>

              <h2 className="text-3xl font-bold text-slate-900 mb-6">Data Security</h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                We implement appropriate security measures to protect your personal information against 
                unauthorized access, alteration, disclosure, or destruction.
              </p>

              <h2 className="text-3xl font-bold text-slate-900 mb-6">Contact Us</h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                If you have any questions about this Privacy Policy, please contact us at 
                <a href="mailto:info@neocastalloys.com" className="text-orange-600 hover:text-orange-700">
                  info@neocastalloys.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
