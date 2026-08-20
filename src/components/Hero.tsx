import React from 'react';
import { Crown, Sparkles, Phone, MessageCircle, ArrowRight, GraduationCap, Instagram, MapPin } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { Language } from '../types';

interface HeroProps {
  currentLang: Language;
  onOpenBooking: () => void;
  onOpenGallery: () => void;
}

export const Hero: React.FC<HeroProps> = ({ currentLang, onOpenBooking, onOpenGallery }) => {
  const titles = {
    en: {
      tag: 'Unisex Excellence & Academy',
      headlineTop: 'BEAUTY',
      headlineMid: 'BEYOND',
      headlineItalic: 'Borders.',
      sub: 'Sahnewal\'s premier destination for professional grooming and aesthetic mastery. We blend royal hospitality with cutting-edge beauty techniques for both women and men.',
      bookBtn: 'Book Appointment',
      viewGalleryBtn: 'View Portfolio',
      academyBtn: 'The Academy',
      callBtn: 'Call Us',
    },
    pa: {
      tag: 'ਯੂਨੀਸੈਕਸ ਸੈਲੂਨ ਅਤੇ ਅਕੈਡਮੀ',
      headlineTop: 'ਬਿਊਟੀ',
      headlineMid: 'ਅਤੇ ਸ਼ਾਨਦਾਰ',
      headlineItalic: 'ਸਟਾਈਲਿੰਗ.',
      sub: 'ਸਾਹਨੇਵਾਲ ਦੇ ਮੇਨ ਮਾਰਕੀਟ ਵਿੱਚ ਬ੍ਰਾਈਡਲ ਅਤੇ ਪਾਰਟੀ ਮੇਕਅੱਪ, ਲੇਡੀਜ਼ ਅਤੇ ਜੈਂਟਸ ਹੇਅਰ ਕਟਿੰਗ, ਡਰਮਾਪਲੇਨਿੰਗ ਅਤੇ ਬਿਊਟੀ ਕੋਰਸਾਂ ਲਈ ਨੰਬਰ 1 ਸੈਲੂਨ।',
      bookBtn: 'ਅਪਾਇੰਟਮੈਂਟ ਬੁੱਕ ਕਰੋ',
      viewGalleryBtn: 'ਪੋਰਟਫੋਲੀਓ ਦੇਖੋ',
      academyBtn: 'ਟ੍ਰੇਨਿੰਗ ਅਕੈਡਮੀ',
      callBtn: 'ਸਿੱਧਾ ਕਾਲ ਕਰੋ',
    },
    hi: {
      tag: 'यूनिसेक्स सैलून और अकादमी',
      headlineTop: 'शाही',
      headlineMid: 'स्टाइलिंग और',
      headlineItalic: 'सौंदर्य.',
      sub: 'साहनेवाल मेन मार्केट में ब्राइडल और पार्टी मेकअप, लेडीज और जेंट्स हेयरकट, डर्माप्लेनिंग और सर्टिफाइड ब्यूटी ट्रेनिंग का अग्रणी संस्थान।',
      bookBtn: 'अपॉइंटमेंट बुक करें',
      viewGalleryBtn: 'पोर्टफोलियो देखें',
      academyBtn: 'ट्रेनिंग अकादमी',
      callBtn: 'कॉल करें',
    }
  };

  const t = titles[currentLang];

  return (
    <section id="hero" className="relative bg-[#FDFCF8] border-b border-[#E5E1D8] overflow-hidden pt-8 pb-16 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          
          {/* Left Column: Editorial Headline & Actions (7 Cols) */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
            <div>
              {/* Badge */}
              <div className="mb-5 inline-block">
                <span className="font-sans text-[11px] uppercase tracking-[0.2em] bg-black text-white px-3 py-1 font-semibold">
                  {t.tag}
                </span>
              </div>

              {/* Editorial Large Display Headline */}
              <h1 className="font-['Playfair_Display',serif] text-5xl sm:text-7xl lg:text-[76px] xl:text-[84px] leading-[0.9] tracking-tighter text-[#1C1C1C] uppercase font-black mb-6">
                {t.headlineTop} <br />
                {t.headlineMid} <br />
                <span className="italic text-[#C5A35D] normal-case font-serif font-normal">{t.headlineItalic}</span>
              </h1>

              {/* Editorial Subtitle */}
              <p className="font-sans text-sm sm:text-base leading-relaxed text-[#4A463F] max-w-lg mb-8">
                {t.sub}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  onClick={onOpenBooking}
                  id="hero-book-appointment-btn"
                  className="bg-[#1C1C1C] hover:bg-black text-white font-sans text-xs uppercase tracking-[0.2em] font-bold px-7 py-4 shadow-sm transition-all duration-200 cursor-pointer flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-[#C5A35D]" />
                  <span>{t.bookBtn}</span>
                </button>

                <a
                  href="#gallery"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenGallery();
                    document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  id="hero-view-gallery-btn"
                  className="bg-transparent hover:bg-[#1C1C1C] hover:text-white text-[#1C1C1C] border border-[#1C1C1C] font-sans text-xs uppercase tracking-[0.2em] font-bold px-6 py-4 transition-all duration-200 cursor-pointer flex items-center gap-2"
                >
                  <span>{t.viewGalleryBtn}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href={`https://wa.me/${SALON_INFO.whatsapp}?text=Hello%20Royal%20Salon,%20I%20want%20to%20inquire%20about%20services/courses`}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="hero-whatsapp-btn"
                  className="bg-[#F3F0E9] hover:bg-[#E5E1D8] text-[#1C1C1C] border border-[#E5E1D8] font-sans text-xs uppercase tracking-[0.15em] font-bold px-5 py-4 transition-all flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-700" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Editorial Footer Grid in Hero */}
            <div className="grid grid-cols-2 gap-6 border-t border-[#E5E1D8] pt-8">
              <div>
                <h4 className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#8A8475] mb-2 font-semibold">
                  Direct Inquiries
                </h4>
                <a href={`tel:${SALON_INFO.phones[0]}`} className="block font-['Playfair_Display',serif] text-lg text-[#1C1C1C] hover:text-[#C5A35D] font-bold tracking-tight">
                  {SALON_INFO.phones[0]}
                </a>
                <a href={`tel:${SALON_INFO.phones[1]}`} className="block font-['Playfair_Display',serif] text-lg text-[#1C1C1C] hover:text-[#C5A35D] font-bold tracking-tight">
                  {SALON_INFO.phones[1]}
                </a>
              </div>

              <div>
                <h4 className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#8A8475] mb-2 font-semibold">
                  Studio Location
                </h4>
                <p className="font-sans text-xs sm:text-sm text-[#4A463F] leading-snug">
                  Main Market, Sahnewal,<br />
                  Punjab - 141120
                </p>
                <a
                  href="#contact"
                  className="font-sans text-[10px] uppercase tracking-wider text-[#C5A35D] hover:underline font-bold mt-1 inline-block"
                >
                  Directions & Maps →
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Visual Grid (5 Cols) */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            
            {/* Split Top Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Card 1: Ladies & Bridal */}
              <div className="group relative bg-[#F3F0E9] border border-[#E5E1D8] min-h-[220px] sm:min-h-[260px] overflow-hidden flex flex-col justify-end p-6 transition-all duration-300">
                <img
                  src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80"
                  alt="Royal Bridal Makeup"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 opacity-30 group-hover:opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#F3F0E9] via-[#F3F0E9]/70 to-transparent" />
                
                <div className="relative z-10">
                  <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#8A8475] font-bold block mb-1">
                    Ladies Studio
                  </span>
                  <h3 className="font-['Playfair_Display',serif] text-2xl sm:text-3xl text-[#1C1C1C] font-bold leading-tight">
                    Bridal & Makeup
                  </h3>
                  <button
                    onClick={onOpenBooking}
                    className="mt-3 font-sans text-[10px] uppercase tracking-widest text-[#C5A35D] hover:text-black font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <span>Reserve Look</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* Card 2: Gents & Styling */}
              <div className="group relative bg-[#1C1C1C] text-white min-h-[220px] sm:min-h-[260px] overflow-hidden flex flex-col justify-end p-6 border border-black transition-all duration-300">
                <img
                  src="https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=500&q=80"
                  alt="Gents Modern Haircut"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-50 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C] via-[#1C1C1C]/70 to-transparent" />
                
                <div className="relative z-10">
                  <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#C5A35D] font-bold block mb-1">
                    Gents Lounge
                  </span>
                  <h3 className="font-['Playfair_Display',serif] text-2xl sm:text-3xl text-white font-bold leading-tight">
                    Styling & Hair
                  </h3>
                  <button
                    onClick={onOpenBooking}
                    className="mt-3 font-sans text-[10px] uppercase tracking-widest text-[#C5A35D] hover:text-white font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <span>Book Grooming</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>

            </div>

            {/* Card 3: Training Institute Banner in Editorial Ochre/Gold */}
            <div className="bg-[#C5A35D] text-white p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-white/80 font-bold block mb-1">
                  Certified Professional Courses
                </span>
                <h3 className="font-['Playfair_Display',serif] text-2xl sm:text-3xl font-bold leading-tight text-white">
                  Training Institute
                </h3>
                <p className="font-sans text-xs text-white/90 mt-1 max-w-sm">
                  100% hands-on learning on live models in Sahnewal.
                </p>
              </div>

              <div className="text-left sm:text-right border-t sm:border-t-0 sm:border-l border-white/20 pt-3 sm:pt-0 sm:pl-6 shrink-0">
                <p className="font-['Playfair_Display',serif] text-3xl sm:text-4xl font-bold text-white leading-none">
                  7.9K+
                </p>
                <p className="font-sans text-[10px] uppercase tracking-widest text-white/80 mt-1 font-semibold">
                  Students & Followers
                </p>
                <a
                  href="#institute"
                  className="inline-block mt-2 bg-black text-white hover:bg-neutral-900 font-sans text-[9px] uppercase tracking-[0.2em] font-bold px-3 py-1.5"
                >
                  View Academy
                </a>
              </div>
            </div>

            {/* Card 4: Stats & Social Proof Bottom Bar */}
            <div className="border border-[#E5E1D8] bg-white p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-8">
                <div>
                  <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-[#8A8475] mb-0.5 font-bold">
                    Experience
                  </p>
                  <p className="font-['Playfair_Display',serif] text-xl font-bold text-[#1C1C1C]">
                    12+ Yrs
                  </p>
                </div>
                <div className="border-l border-[#E5E1D8] pl-8">
                  <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-[#8A8475] mb-0.5 font-bold">
                    Services
                  </p>
                  <p className="font-['Playfair_Display',serif] text-xl font-bold text-[#1C1C1C]">
                    50+ Looks
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-[#8A8475] mb-0.5 font-bold">
                  Official Instagram
                </p>
                <a
                  href={SALON_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-['Playfair_Display',serif] text-base font-bold italic tracking-tight text-[#1C1C1C] hover:text-[#C5A35D] flex items-center gap-1.5 justify-end"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#C5A35D]" />
                  <span>@royal_salonunisex</span>
                </a>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
