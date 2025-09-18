import React from 'react';

export default function TermsOfUsePage() {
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
              Terms of{' '}
              <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
                Use
              </span>
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Please read these terms carefully before using our website and services.
            </p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Acceptance of Terms</h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                By accessing and using this website, you accept and agree to be bound by the terms 
                and provision of this agreement. If you do not agree to abide by the above, 
                please do not use this service.
              </p>

              <h2 className="text-3xl font-bold text-slate-900 mb-6">Use License</h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Permission is granted to temporarily download one copy of the materials on 
                Neocast Alloys' website for personal, non-commercial transitory viewing only. 
                This is the grant of a license, not a transfer of title.
              </p>

              <h2 className="text-3xl font-bold text-slate-900 mb-6">Disclaimer</h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                The materials on Neocast Alloys' website are provided on an 'as is' basis. 
                Neocast Alloys makes no warranties, expressed or implied, and hereby disclaims 
                and negates all other warranties including without limitation, implied warranties 
                or conditions of merchantability, fitness for a particular purpose, or non-infringement 
                of intellectual property or other violation of rights.
              </p>

              <h2 className="text-3xl font-bold text-slate-900 mb-6">Limitations</h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                In no event shall Neocast Alloys or its suppliers be liable for any damages 
                (including, without limitation, damages for loss of data or profit, or due to 
                business interruption) arising out of the use or inability to use the materials 
                on Neocast Alloys' website.
              </p>

              <h2 className="text-3xl font-bold text-slate-900 mb-6">Revisions</h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Neocast Alloys may revise these terms of service for its website at any time 
                without notice. By using this website, you are agreeing to be bound by the 
                then current version of these terms of service.
              </p>

              <h2 className="text-3xl font-bold text-slate-900 mb-6">Contact Information</h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                If you have any questions about these Terms of Use, please contact us at 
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
