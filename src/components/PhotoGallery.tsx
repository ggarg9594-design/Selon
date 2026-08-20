import React, { useState } from 'react';
import { Camera, Sparkles, X, Eye, Instagram, CheckCircle2, Scissors, Crown, GraduationCap } from 'lucide-react';
import { GALLERY_ITEMS, SALON_INFO } from '../data/salonData';
import { GalleryItem, Language } from '../types';

interface PhotoGalleryProps {
  currentLang: Language;
  onSelectServiceForBooking: (serviceTitle: string) => void;
}

export const PhotoGallery: React.FC<PhotoGalleryProps> = ({ currentLang, onSelectServiceForBooking }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'haircut' | 'styling' | 'makeup' | 'skin' | 'training'>('all');
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);

  const filterTabs = [
    { id: 'all', label: { en: 'All Works', pa: 'ਸਾਰੀਆਂ ਫੋਟੋਆਂ', hi: 'सभी फोटो' }, icon: Camera },
    { id: 'haircut', label: { en: 'Hair Cutting & Fades', pa: 'ਹੇਅਰ ਕਟਿੰਗ (ਜੈਂਟਸ)', hi: 'हेयर कटिंग (जेंट्स)' }, icon: Scissors },
    { id: 'styling', label: { en: 'Designer Hair Styling', pa: 'ਡਿਜ਼ਾਈਨਰ ਹੇਅਰ ਸਟਾਈਲ', hi: 'डिजाइनर हेयर स्टाइल' }, icon: Crown },
    { id: 'makeup', label: { en: 'Bridal & Party Makeup', pa: 'ਬ੍ਰਾਈਡਲ ਤੇ ਮੇਕਅੱਪ', hi: 'ब्राइडल व मेकअप' }, icon: Sparkles },
    { id: 'skin', label: { en: 'Dermaplaning & Skin', pa: 'ਡਰਮਾਪਲੇਨਿੰਗ ਸਕਿਨ', hi: 'डर्माप्लेनिंग स्किन' }, icon: CheckCircle2 },
    { id: 'training', label: { en: 'Institute Training', pa: 'ਸਟੂਡੈਂਟ ਟ੍ਰੇਨਿੰਗ', hi: 'स्टूडेंट ट्रेनिंग' }, icon: GraduationCap },
  ];

  const filteredItems = activeTab === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeTab);

  const sectionTitles = {
    en: {
      tag: 'Visual Portfolio & Lookbook',
      title: 'Curated Hair, Styling & Makeup Artistry',
      desc: 'Explore real transformations from Royal Salon Sahnewal, featuring modern haircuts, bespoke designer styling, HD bridal makeup, dermaplaning skincare, and academy sessions.',
      bookLookBtn: 'Reserve Look',
      instagramNotice: 'Follow our official Instagram for 550+ recent client posts and daily stories.'
    },
    pa: {
      tag: 'ਸਾਡੇ ਕੰਮ ਅਤੇ ਸਟਾਈਲ ਦੀ ਗੈਲਰੀ',
      title: 'ਹੇਅਰ ਕਟਿੰਗ, ਡਿਜ਼ਾਈਨਰ ਸਟਾਈਲਿੰਗ ਅਤੇ ਮੇਕਅੱਪ ਫੋਟੋਜ਼',
      desc: 'ਰਾਇਲ ਸੈਲੂਨ ਸਾਹਨੇਵਾਲ ਦੇ ਅਸਲ ਕੰਮ ਦੀਆਂ ਫੋਟੋਆਂ: ਜੈਂਟਸ ਹੇਅਰਕੱਟ, ਡਿਜ਼ਾਈਨਰ ਬਾਲਯਾਜ, ਬ੍ਰਾਈਡਲ ਮੇਕਅੱਪ, ਡਰਮਾਪਲੇਨਿੰਗ ਅਤੇ ਟ੍ਰੇਨਿੰਗ ਸੈਸ਼ਨ।',
      bookLookBtn: 'ਇਹ ਲੁੱਕ ਬੁੱਕ ਕਰੋ',
      instagramNotice: 'ਸਾਡੇ ਇੰਸਟਾਗ੍ਰਾਮ ਅਕਾਊਂਟ ਤੇ 550+ ਲੇਟੈਸਟ ਪੋਸਟਾਂ ਅਤੇ ਸਟਾਈਲ ਦੇਖੋ।'
    },
    hi: {
      tag: 'हमारे काम और लुक्स का शोकेस',
      title: 'हेयर कटिंग, डिजाइनर हेयरस्टाइल और मेकअप फोटो गैलरी',
      desc: 'रॉयल सैलून साहनेवाल के वास्तविक काम की तस्वीरें: मेंस हेयरकट व फेड, डिजाइनर हेयर कलर, ब्राइडल एचडी मेकअप, डर्माप्लेनिंग और ट्रेनिंग वर्क।',
      bookLookBtn: 'यह लुक बुक करें',
      instagramNotice: 'हमारे इंस्टाग्राम पर 550+ लेटेस्ट पोस्ट्स और वीडियो देखें।'
    }
  };

  const t = sectionTitles[currentLang];

  return (
    <section id="gallery" className="py-20 bg-[#FAF8F3] border-b border-[#E5E1D8] relative">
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

        {/* Filter Tabs */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-12">
          {filterTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                id={`gallery-filter-${tab.id}`}
                className={`flex items-center gap-2 px-4 py-2.5 font-sans text-xs uppercase tracking-wider font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#1C1C1C] text-white shadow-sm'
                    : 'bg-[#F3F0E9] text-[#4A463F] border border-[#E5E1D8] hover:border-black hover:text-black'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#C5A35D]' : 'text-[#8A8475]'}`} />
                <span>{tab.label[currentLang]}</span>
              </button>
            );
          })}
        </div>

        {/* Photo Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group bg-white border border-[#E5E1D8] hover:border-[#1C1C1C] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              id={`gallery-card-${item.id}`}
            >
              {/* Photo Container */}
              <div className="relative h-72 w-full overflow-hidden bg-[#F3F0E9]">
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />

                {/* Top Badges */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <span className="font-sans text-[10px] font-bold uppercase tracking-widest bg-black text-white px-2.5 py-1">
                    {item.categoryLabel[currentLang]}
                  </span>
                  {item.badge && (
                    <span className="font-sans text-[10px] font-bold uppercase bg-[#C5A35D] text-white px-2 py-0.5 shadow-sm">
                      {item.badge}
                    </span>
                  )}
                </div>

                {/* Quick Zoom Action Icon */}
                <button
                  onClick={() => setSelectedPhoto(item)}
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30 backdrop-blur-[1px] cursor-pointer"
                  title="View Full Photo"
                  aria-label="View photo in fullscreen"
                >
                  <div className="w-11 h-11 bg-white text-black flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
                    <Eye className="w-5 h-5 text-[#1C1C1C]" />
                  </div>
                </button>
              </div>

              {/* Photo Details */}
              <div className="p-5 flex-1 flex flex-col justify-between bg-white border-t border-[#E5E1D8]">
                <div>
                  <h3 className="font-['Playfair_Display',serif] text-xl font-bold text-[#1C1C1C] group-hover:text-[#C5A35D] transition-colors">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs text-[#6B665A] mt-2 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E5E1D8] flex items-center justify-between">
                  <span className="font-sans text-xs text-[#8A8475] font-medium flex items-center gap-1.5">
                    <Instagram className="w-3.5 h-3.5 text-[#C5A35D]" />
                    {item.instagramTag || '@royal_salonunisex'}
                  </span>
                  <button
                    onClick={() => {
                      onSelectServiceForBooking(item.title);
                    }}
                    className="font-sans text-[11px] uppercase tracking-wider bg-[#1C1C1C] hover:bg-black text-white font-bold px-3.5 py-2 transition-colors cursor-pointer"
                  >
                    {t.bookLookBtn}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram Notice Strip */}
        <div className="mt-14 bg-[#F3F0E9] border border-[#E5E1D8] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-12 h-12 bg-[#1C1C1C] flex items-center justify-center shrink-0">
              <Instagram className="w-6 h-6 text-[#C5A35D]" />
            </div>
            <div>
              <h4 className="font-['Playfair_Display',serif] text-lg font-bold text-[#1C1C1C] flex items-center gap-2 justify-center sm:justify-start">
                <span>{SALON_INFO.instagramStats.handle}</span>
                <span className="font-sans text-[10px] uppercase tracking-widest bg-black text-white px-2 py-0.5 font-bold">
                  {SALON_INFO.instagramStats.followers} Followers
                </span>
              </h4>
              <p className="font-sans text-xs text-[#6B665A] mt-0.5">{t.instagramNotice}</p>
            </div>
          </div>

          <a
            href={SALON_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 flex items-center gap-2 bg-[#1C1C1C] hover:bg-black text-white font-sans font-bold text-xs uppercase tracking-[0.15em] px-6 py-3.5 shadow-sm transition-all"
          >
            <Instagram className="w-4 h-4 text-[#C5A35D]" />
            <span>Visit Instagram Profile</span>
          </a>
        </div>

      </div>

      {/* Fullscreen Lightbox Modal */}
      {selectedPhoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="relative max-w-4xl w-full bg-[#FDFCF8] border border-black overflow-hidden shadow-2xl">
            {/* Close Button */}
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 z-20 w-9 h-9 bg-black text-white hover:bg-neutral-800 flex items-center justify-center cursor-pointer"
              aria-label="Close photo view"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Photo Zoom */}
              <div className="relative h-80 md:h-[480px] bg-black">
                <img
                  src={selectedPhoto.image}
                  alt={selectedPhoto.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Information & Action */}
              <div className="p-6 md:p-8 flex flex-col justify-between space-y-6 bg-[#FDFCF8]">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="font-sans text-[10px] font-bold uppercase tracking-widest bg-black text-white px-2.5 py-1">
                      {selectedPhoto.categoryLabel[currentLang]}
                    </span>
                    {selectedPhoto.badge && (
                      <span className="font-sans text-[10px] font-bold uppercase bg-[#C5A35D] text-white px-2.5 py-1">
                        {selectedPhoto.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl font-bold font-['Playfair_Display',serif] text-[#1C1C1C]">
                    {selectedPhoto.title}
                  </h3>

                  <p className="font-sans text-sm text-[#4A463F] mt-4 leading-relaxed">
                    {selectedPhoto.description}
                  </p>

                  <div className="mt-6 p-4 bg-[#F3F0E9] border border-[#E5E1D8] font-sans text-xs text-[#6B665A] space-y-1">
                    <p className="font-bold text-[#1C1C1C]">Royal Salon & Training Institute • Sahnewal</p>
                    <p>Performed with premium salon products, hygiene protocols & expert precision.</p>
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t border-[#E5E1D8]">
                  <button
                    onClick={() => {
                      const service = selectedPhoto.title;
                      setSelectedPhoto(null);
                      onSelectServiceForBooking(service);
                    }}
                    className="w-full py-3.5 bg-[#1C1C1C] hover:bg-black text-white font-sans uppercase tracking-[0.2em] font-bold text-xs shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-[#C5A35D]" />
                    <span>{t.bookLookBtn}</span>
                  </button>
                  <button
                    onClick={() => setSelectedPhoto(null)}
                    className="w-full py-2 font-sans text-xs uppercase tracking-wider text-[#8A8475] hover:text-black cursor-pointer"
                  >
                    Close Preview
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
