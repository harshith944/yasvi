import { useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { StudyAbroadSection } from './components/StudyAbroadSection';
import { ServicesShowcaseSection } from './components/ServicesShowcaseSection';
import { VisaServicesSection } from './components/VisaServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import {
  ConsultationSection,
  type ConsultationPrefill,
} from './components/ConsultationSection';
import { Footer } from './components/Footer';
import { WhatsAppWidget } from './components/WhatsAppWidget';

export default function App() {
  const [prefill, setPrefill] = useState<ConsultationPrefill | null>(null);

  const scrollToBooking = () => {
    const target = document.getElementById('book');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookFromHero = () => {
    scrollToBooking();
  };

  const handleSelectCountryInquiry = (destinationName: string, note?: string) => {
    setPrefill({
      destination: destinationName,
      service: 'University & Course Guidance',
      notes: note ?? '',
      nonce: Date.now(),
    });
    scrollToBooking();
  };

  const handleSelectServiceInquiry = (serviceTitle: string) => {
    setPrefill({
      service: serviceTitle,
      nonce: Date.now(),
    });
    scrollToBooking();
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <HeroSection onBookConsultation={handleBookFromHero} />
      <main>
        <StudyAbroadSection onSelectCountryInquiry={handleSelectCountryInquiry} />
        <ServicesShowcaseSection onSelectService={handleSelectServiceInquiry} />
        <VisaServicesSection onSelectServiceInquiry={handleSelectServiceInquiry} />
        <TestimonialsSection />
        <FaqSection />
        <ConsultationSection prefill={prefill} />
      </main>
      <Footer />
      <WhatsAppWidget />
    </div>
  );
}
