import { HeroSection } from '@/components/sections/HeroSection';
import { StatsSection } from '@/components/sections/StatsSection';
import { ProductsSection } from '@/components/sections/ProductsSection';
import { IndustriesSection } from '@/components/sections/IndustriesSection';
import { ClientLogosSection } from '@/components/sections/ClientLogosSection';
import { OfficesSection } from '@/components/sections/OfficesSection';
import { CertificationsSection } from '@/components/sections/CertificationsSection';
import { ContactForm } from '@/components/sections/ContactForm';

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProductsSection />
      <IndustriesSection />
      <OfficesSection />
       <StatsSection />
      <CertificationsSection />
      
      {/* Contact Form Section */}
      <section className="py-10 bg-gray-50">
          
          <ContactForm />
        
      </section>
    </>
  );
}
