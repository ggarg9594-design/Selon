import React, { useState } from 'react';
import { Crown, Phone, Instagram, Calendar, Menu, X, Globe, MapPin } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { Language } from '../types';

interface NavbarProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenBooking: (serviceName?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentLang, onLanguageChange, onOpenBooking }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: { en: 'The Salon', pa: 'ਸੈਲੂਨ', hi: 'सैलून' }, href: '#hero' },
    { name: { en: 'Portfolio', pa: 'ਫੋਟੋ ਗੈਲਰੀ', hi: 'फोटो गैलरी' }, href: '#gallery' },
    { name: { en: 'Ladies Services', pa: 'ਲੇਡੀਜ਼ ਸਰਵਿਸਿਜ਼', hi: 'लेडीज सर्विसेज' }, href: '#services-ladies' },
    { name: { en: 'Gents Services', pa: 'ਜੈਂਟਸ ਸਰਵਿਸਿਜ਼', hi: 'जेंट्स सर्विसेज' }, href: '#services-gents' },
    { name: { en: 'The Academy', pa: 'ਟ੍ਰੇਨਿੰਗ ਅਕੈਡਮੀ', hi: 'ट्रेनिंग अकादमी' }, href: '#institute' },
    { name: { en: 'Contact & Location', pa: 'ਸੰਪਰਕ', hi: 'संपर्क' }, href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#FDFCF8]/95 backdrop-blur-md border-b border-[#E5E1D8] transition-all duration-200">
      {/* Top Banner with editorial typography */}
      <div className="bg-[#1C1C1C] text-white/90 text-xs py-2 px-4 border-b border-black">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 font-sans text-[11px] tracking-wider uppercase text-[#C5A35D] font-semibold">
              <MapPin className="w-3 h-3 text-[#C5A35D]" />
              {SALON_INFO.addressShort}
            </span>
            <span className="text-[#8A8475] hidden sm:inline">•</span>
            <span className="hidden sm:inline font-sans text-[11px] tracking-widest uppercase text-white/70">
              Open 7 Days: 9:00 AM - 8:30 PM
            </span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={`tel:${SALON_INFO.phones[0]}`}
              className="flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-wider text-white hover:text-[#C5A35D] transition-colors"
              id="top-call-link"
            >
              <Phone className="w-3 h-3 text-[#C5A35D]" />
              <span className="font-medium">{SALON_INFO.phones[0]}</span>
            </a>
            <a
              href={SALON_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-wider hover:text-[#C5A35D] transition-colors text-white/80"
              id="top-instagram-link"
            >
              <Instagram className="w-3 h-3 text-[#C5A35D]" />
              <span className="hidden md:inline font-medium">@royal_salonunisex (7.9k+)</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo - Editorial Style */}
          <a href="#hero" className="flex items-center gap-3.5 group" id="nav-brand-logo">
            <div className="w-10 h-10 bg-[#1C1C1C] flex items-center justify-center text-[#C5A35D] group-hover:bg-[#C5A35D] group-hover:text-black transition-colors duration-200">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <div className="font-['Playfair_Display',serif] text-xl sm:text-2xl font-black uppercase tracking-tighter text-[#1C1C1C] flex items-center gap-2 leading-none">
                ROYAL SALON
                <span className="font-sans text-[9px] font-bold uppercase tracking-widest bg-black text-white px-1.5 py-0.5">
                  Unisex
                </span>
              </div>
              <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#8A8475] mt-1 font-medium">
                & Training Institute • Sahnewal
              </p>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                className="font-sans text-[11px] uppercase tracking-[0.15em] font-medium text-[#4A463F] hover:text-black hover:border-b hover:border-black transition-all pb-1 cursor-pointer"
                id={`desktop-nav-link-${idx}`}
              >
                {link.name[currentLang]}
              </a>
            ))}
          </nav>

          {/* Action CTAs & Language Switcher */}
          <div className="hidden sm:flex items-center gap-4">
            {/* Language Selector */}
            <div className="flex items-center bg-[#F3F0E9] border border-[#E5E1D8] p-0.5 text-xs">
              <Globe className="w-3.5 h-3.5 ml-2 mr-1 text-[#8A8475]" />
              {(['en', 'pa', 'hi'] as Language[]).map((lang) => (
                <button
                  key={lang}
                  onClick={() => onLanguageChange(lang)}
                  id={`lang-btn-${lang}`}
                  className={`px-2 py-1 font-sans text-[11px] uppercase tracking-wider font-semibold transition-colors cursor-pointer ${
                    currentLang === lang
                      ? 'bg-[#1C1C1C] text-white shadow-sm'
                      : 'text-[#8A8475] hover:text-black'
                  }`}
                >
                  {lang === 'en' ? 'EN' : lang === 'pa' ? 'ਪੰਜਾਬੀ' : 'हिंदी'}
                </button>
              ))}
            </div>

            <button
              onClick={() => onOpenBooking()}
              id="nav-book-btn"
              className="flex items-center gap-2 bg-[#1C1C1C] hover:bg-black text-white font-sans text-[11px] uppercase tracking-[0.2em] font-bold px-5 py-3 transition-all duration-200 cursor-pointer shadow-sm"
            >
              <Calendar className="w-3.5 h-3.5 text-[#C5A35D]" />
              <span>{currentLang === 'pa' ? 'ਬੁਕਿੰਗ ਕਰੋ' : currentLang === 'hi' ? 'बुकिंग करें' : 'Book Now'}</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => onOpenBooking()}
              className="bg-[#1C1C1C] text-white text-[11px] font-sans font-bold uppercase tracking-wider px-3 py-1.5 sm:hidden"
            >
              {currentLang === 'pa' ? 'ਬੁਕਿੰਗ' : currentLang === 'hi' ? 'बुक करें' : 'Book'}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 bg-[#F3F0E9] text-[#1C1C1C] border border-[#E5E1D8] hover:bg-[#E5E1D8]"
              aria-label="Toggle navigation menu"
              id="mobile-menu-toggle-btn"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FDFCF8] border-b border-[#E5E1D8] px-6 pt-4 pb-8 space-y-5 animate-in slide-in-from-top-2">
          {/* Language Switcher in Mobile */}
          <div className="flex items-center justify-between pb-3 border-b border-[#E5E1D8]">
            <span className="font-sans text-[11px] uppercase tracking-widest text-[#8A8475] flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-[#C5A35D]" /> Language / ਭਾਸ਼ਾ
            </span>
            <div className="flex bg-[#F3F0E9] border border-[#E5E1D8] p-0.5 text-xs">
              {(['en', 'pa', 'hi'] as Language[]).map((lang) => (
                <button
                  key={lang}
                  onClick={() => onLanguageChange(lang)}
                  className={`px-2.5 py-1 font-sans text-[11px] uppercase font-bold tracking-wider ${
                    currentLang === lang
                      ? 'bg-[#1C1C1C] text-white'
                      : 'text-[#8A8475]'
                  }`}
                >
                  {lang === 'en' ? 'EN' : lang === 'pa' ? 'ਪੰਜਾਬੀ' : 'हिंदी'}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            {navLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2.5 font-sans text-sm font-semibold uppercase tracking-widest text-[#1C1C1C] border-b border-[#E5E1D8]/60 hover:text-[#C5A35D] transition-colors"
                id={`mobile-nav-link-${idx}`}
              >
                {link.name[currentLang]}
              </a>
            ))}
          </div>

          <div className="pt-2 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              id="mobile-drawer-book-btn"
              className="w-full flex items-center justify-center gap-2 bg-[#1C1C1C] text-white font-sans text-xs uppercase tracking-[0.2em] font-bold py-3.5 shadow-sm"
            >
              <Calendar className="w-4 h-4 text-[#C5A35D]" />
              <span>{currentLang === 'pa' ? 'ਅਪਾਇੰਟਮੈਂਟ ਬੁੱਕ ਕਰੋ' : currentLang === 'hi' ? 'अपॉइंटमेंट बुक करें' : 'Book Appointment / Training'}</span>
            </button>
            <div className="grid grid-cols-2 gap-3 text-center text-xs">
              <a
                href={`tel:${SALON_INFO.phones[0]}`}
                className="flex items-center justify-center gap-1.5 bg-[#F3F0E9] border border-[#E5E1D8] py-2.5 text-[#1C1C1C] font-sans font-bold uppercase tracking-wider text-[11px]"
              >
                <Phone className="w-3.5 h-3.5 text-[#C5A35D]" />
                {SALON_INFO.phones[0]}
              </a>
              <a
                href={SALON_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 bg-[#F3F0E9] border border-[#E5E1D8] py-2.5 text-[#1C1C1C] font-sans font-bold uppercase tracking-wider text-[11px]"
              >
                <Instagram className="w-3.5 h-3.5 text-[#C5A35D]" />
                Instagram
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
