import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PhotoGallery } from './components/PhotoGallery';
import { ServicesSection } from './components/ServicesSection';
import { TrainingInstitute } from './components/TrainingInstitute';
import { InstagramSpotlight } from './components/InstagramSpotlight';
import { Testimonials } from './components/Testimonials';
import { LocationContact } from './components/LocationContact';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { FloatingActions } from './components/FloatingActions';
import { Language } from './types';

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>('en');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [prefilledService, setPrefilledService] = useState('');

  const handleOpenBooking = (serviceName: string = '') => {
    setPrefilledService(serviceName);
    setIsBookingOpen(true);
  };

  const handleOpenGallery = () => {
    const galleryEl = document.getElementById('gallery');
    if (galleryEl) {
      galleryEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-[#1C1C1C] font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Navigation Bar */}
      <Navbar
        currentLang={currentLang}
        onLanguageChange={setCurrentLang}
        onOpenBooking={() => handleOpenBooking('')}
      />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero
          currentLang={currentLang}
          onOpenBooking={() => handleOpenBooking('')}
          onOpenGallery={handleOpenGallery}
        />

        {/* Dedicated Photo Gallery (Hair Cutting, Designer Hair Styling, Bridal & Party Makeup, Dermaplaning, Training) */}
        <PhotoGallery
          currentLang={currentLang}
          onSelectServiceForBooking={handleOpenBooking}
        />

        {/* Services Menu (Ladies & Gents) */}
        <ServicesSection
          currentLang={currentLang}
          onBookService={handleOpenBooking}
        />

        {/* Training Institute Section */}
        <TrainingInstitute
          currentLang={currentLang}
          onInquireCourse={handleOpenBooking}
        />

        {/* Instagram Spotlight & Social Proof */}
        <InstagramSpotlight
          currentLang={currentLang}
          onOpenBooking={() => handleOpenBooking('')}
        />

        {/* Client Reviews & Testimonials */}
        <Testimonials
          currentLang={currentLang}
        />

        {/* Location, Maps & Contact */}
        <LocationContact
          currentLang={currentLang}
        />
      </main>

      {/* Footer */}
      <Footer
        currentLang={currentLang}
        onOpenBooking={handleOpenBooking}
      />

      {/* Floating Call & WhatsApp Buttons */}
      <FloatingActions
        onOpenBooking={() => handleOpenBooking('')}
      />

      {/* Interactive Booking & Inquiry Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        currentLang={currentLang}
        initialService={prefilledService}
      />
    </div>
  );
}
