import React, { useState } from 'react';
import { Sparkles, Scissors, Clock, ArrowRight, Check, Heart, Shield } from 'lucide-react';
import { SERVICES_DATA } from '../data/salonData';
import { Language, ServiceItem } from '../types';

interface ServicesSectionProps {
  currentLang: Language;
  onBookService: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ currentLang, onBookService }) => {
  const [selectedGender, setSelectedGender] = useState<'all' | 'ladies' | 'gents'>('all');
  const [activeSubcategory, setActiveSubcategory] = useState<string>('all');

  const filteredServices = SERVICES_DATA.filter(service => {
    const genderMatch = selectedGender === 'all' || service.category === selectedGender;
    const subcategoryMatch = activeSubcategory === 'all' || service.subcategory === activeSubcategory;
    return genderMatch && subcategoryMatch;
  });

  const subcategories = Array.from(new Set(
    SERVICES_DATA
      .filter(s => selectedGender === 'all' || s.category === selectedGender)
      .map(s => s.subcategory)
  ));

  const content = {
    en: {
      tag: 'Service Directory & Menu',
      title: 'Artisanal Salon Treatments',
      desc: 'Expert care crafted for Ladies & Gents. From royal bridal looks and trendsetting fades to specialty dermaplaning and keratin therapies.',
      tabAll: 'All Treatments',
      tabLadies: 'Ladies Collection',
      tabGents: 'Gents Collection',
      bookBtn: 'Reserve Service',
      popular: 'Signature',
      estDuration: 'Duration',
    },
    pa: {
      tag: 'ਸੇਵਾਵਾਂ ਦੀ ਸੂਚੀ',
      title: 'ਸਾਡੀਆਂ ਯੂਨੀਸੈਕਸ ਸੈਲੂਨ ਸੇਵਾਵਾਂ',
      desc: 'ਲੇਡੀਜ਼ ਅਤੇ ਜੈਂਟਸ ਦੋਵਾਂ ਲਈ ਉੱਚ ਦਰਜੇ ਦੀਆਂ ਸੇਵਾਵਾਂ: ਬ੍ਰਾਈਡਲ ਮੇਕਅੱਪ, ਹੇਅਰ ਸਟਾਈਲਿੰਗ, ਮਾਡਰਨ ਹੇਅਰ ਕਟਿੰਗ, ਡਰਮਾਪਲੇਨਿੰਗ ਅਤੇ ਗਰੂਮਿੰਗ।',
      tabAll: 'ਸਾਰੀਆਂ ਸੇਵਾਵਾਂ',
      tabLadies: 'ਲੇਡੀਜ਼ ਸੇਵਾਵਾਂ',
      tabGents: 'ਜੈਂਟਸ ਸੇਵਾਵਾਂ',
      bookBtn: 'ਸੇਵਾ ਬੁੱਕ ਕਰੋ',
      popular: 'ਸਭ ਤੋਂ ਵੱਧ ਪਸੰਦੀਦਾ',
      estDuration: 'ਸਮਾਂ',
    },
    hi: {
      tag: 'सेवाओं की सूची',
      title: 'हमारी यूनिसेक्स सैलून सेवाएं',
      desc: 'महिलाओं और पुरुषों के लिए विशेषज्ञ सेवाएं: ब्राइडल व पार्टी मेकअप, मॉडर्न हेयरकट, डिजाइनर स्टाइलिंग, डर्माप्लेनिंग और स्किनकेयर।',
      tabAll: 'सभी सेवाएं',
      tabLadies: 'लेडीज सेवाएं',
      tabGents: 'जेंट्स सेवाएं',
      bookBtn: 'सेवा बुक करें',
      popular: 'पॉपुलर चॉइस',
      estDuration: 'समय',
    }
  };

  const t = content[currentLang];

  const getServiceName = (item: ServiceItem) => {
    if (currentLang === 'pa') return item.namePa;
    if (currentLang === 'hi') return item.nameHi;
    return item.name;
  };

  const getServiceDesc = (item: ServiceItem) => {
    if (currentLang === 'pa') return item.descriptionPa;
    if (currentLang === 'hi') return item.descriptionHi;
    return item.description;
  };

  return (
    <section id="services" className="py-20 bg-[#FDFCF8] border-b border-[#E5E1D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-block">
            <span className="font-sans text-[11px] uppercase tracking-[0.25em] bg-black text-white px-3 py-1 font-semibold">
              {t.tag}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Playfair_Display',serif] text-[#1C1C1C] tracking-tight uppercase">
            {t.title}
          </h2>

          <p className="text-[#6B665A] text-sm sm:text-base leading-relaxed font-sans max-w-2xl mx-auto">
            {t.desc}
          </p>
        </div>

        {/* Gender Toggle Tabs */}
        <div className="flex justify-center mb-6" id="services-gender-tabs">
          <div className="inline-flex p-1 bg-[#F3F0E9] border border-[#E5E1D8]">
            <button
              onClick={() => { setSelectedGender('all'); setActiveSubcategory('all'); }}
              className={`px-5 py-2 font-sans text-xs uppercase tracking-wider font-bold transition-all cursor-pointer ${
                selectedGender === 'all'
                  ? 'bg-[#1C1C1C] text-white shadow-sm'
                  : 'text-[#6B665A] hover:text-black'
              }`}
            >
              {t.tabAll}
            </button>
            <button
              onClick={() => { setSelectedGender('ladies'); setActiveSubcategory('all'); }}
              id="services-ladies"
              className={`px-5 py-2 font-sans text-xs uppercase tracking-wider font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                selectedGender === 'ladies'
                  ? 'bg-[#1C1C1C] text-white shadow-sm'
                  : 'text-[#6B665A] hover:text-black'
              }`}
            >
              <Heart className="w-3.5 h-3.5 text-[#C5A35D]" />
              <span>{t.tabLadies}</span>
            </button>
            <button
              onClick={() => { setSelectedGender('gents'); setActiveSubcategory('all'); }}
              id="services-gents"
              className={`px-5 py-2 font-sans text-xs uppercase tracking-wider font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                selectedGender === 'gents'
                  ? 'bg-[#1C1C1C] text-white shadow-sm'
                  : 'text-[#6B665A] hover:text-black'
              }`}
            >
              <Scissors className="w-3.5 h-3.5 text-[#C5A35D]" />
              <span>{t.tabGents}</span>
            </button>
          </div>
        </div>

        {/* Subcategory Pills */}
        {subcategories.length > 1 && (
          <div className="flex items-center justify-center flex-wrap gap-2 mb-12">
            <button
              onClick={() => setActiveSubcategory('all')}
              className={`px-3.5 py-1.5 font-sans text-[11px] uppercase tracking-wider font-semibold transition-colors cursor-pointer ${
                activeSubcategory === 'all'
                  ? 'bg-[#1C1C1C] text-white'
                  : 'bg-[#F3F0E9] text-[#6B665A] border border-[#E5E1D8] hover:text-black'
              }`}
            >
              All Categories
            </button>
            {subcategories.map(sub => (
              <button
                key={sub}
                onClick={() => setActiveSubcategory(sub)}
                className={`px-3.5 py-1.5 font-sans text-[11px] uppercase tracking-wider font-semibold transition-colors cursor-pointer ${
                  activeSubcategory === sub
                    ? 'bg-[#1C1C1C] text-white'
                    : 'bg-[#F3F0E9] text-[#6B665A] border border-[#E5E1D8] hover:text-black'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        )}

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map(service => (
            <div
              key={service.id}
              className="group bg-white border border-[#E5E1D8] hover:border-[#1C1C1C] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              id={`service-card-${service.id}`}
            >
              <div>
                {/* Image Header */}
                <div className="relative h-56 w-full overflow-hidden bg-[#F3F0E9]">
                  <img
                    src={service.image}
                    alt={service.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  {/* Category & Badge */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="font-sans text-[10px] font-bold uppercase tracking-wider bg-black/90 text-white px-2.5 py-1">
                      {service.category === 'ladies' ? 'Ladies' : 'Gents'} • {service.subcategory}
                    </span>

                    {service.tag && (
                      <span className="font-sans text-[10px] font-bold uppercase bg-[#C5A35D] text-white px-2 py-0.5 shadow-sm">
                        {service.tag}
                      </span>
                    )}
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 flex items-baseline justify-between text-white">
                    <span className="text-xl font-bold font-['Playfair_Display',serif] text-white drop-shadow">
                      {service.price}
                    </span>
                    <span className="font-sans text-[11px] uppercase tracking-wider text-white/90 flex items-center gap-1 bg-black/70 px-2 py-0.5">
                      <Clock className="w-3 h-3 text-[#C5A35D]" />
                      {service.duration}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 space-y-2">
                  <h3 className="font-['Playfair_Display',serif] text-xl font-bold text-[#1C1C1C] group-hover:text-[#C5A35D] transition-colors">
                    {getServiceName(service)}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-[#6B665A] leading-relaxed">
                    {getServiceDesc(service)}
                  </p>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="p-5 pt-0">
                <button
                  onClick={() => onBookService(getServiceName(service))}
                  id={`book-service-${service.id}`}
                  className="w-full py-3 px-4 bg-[#1C1C1C] hover:bg-black text-white font-sans font-bold text-xs uppercase tracking-[0.15em] flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer shadow-sm"
                >
                  <span>{t.bookBtn}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C5A35D]" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Service Guarantee strip */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-[#FAF8F3] border border-[#E5E1D8] p-5 flex items-center gap-4">
            <div className="w-10 h-10 bg-[#1C1C1C] text-[#C5A35D] flex items-center justify-center shrink-0">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-[#1C1C1C]">Hygiene & Safety Assured</h4>
              <p className="font-sans text-xs text-[#6B665A] mt-0.5">Sterilized blades, clean disposable towels & premium brands.</p>
            </div>
          </div>

          <div className="bg-[#FAF8F3] border border-[#E5E1D8] p-5 flex items-center gap-4">
            <div className="w-10 h-10 bg-[#1C1C1C] text-[#C5A35D] flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-[#1C1C1C]">Custom Consultation</h4>
              <p className="font-sans text-xs text-[#6B665A] mt-0.5">Tailored haircut & makeup matched to your face shape & occasion.</p>
            </div>
          </div>

          <div className="bg-[#FAF8F3] border border-[#E5E1D8] p-5 flex items-center gap-4">
            <div className="w-10 h-10 bg-[#1C1C1C] text-[#C5A35D] flex items-center justify-center shrink-0">
              <Check className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-[#1C1C1C]">Experienced Master Artists</h4>
              <p className="font-sans text-xs text-[#6B665A] mt-0.5">Experienced professionals with years of beauty & styling mastery.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
