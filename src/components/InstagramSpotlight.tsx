import React from 'react';
import { Instagram, Heart, Sparkles, CheckCircle, ExternalLink, Award } from 'lucide-react';
import { SALON_INFO, WHY_CHOOSE_US } from '../data/salonData';
import { Language } from '../types';

interface InstagramSpotlightProps {
  currentLang: Language;
  onOpenBooking: () => void;
}

export const InstagramSpotlight: React.FC<InstagramSpotlightProps> = ({ currentLang, onOpenBooking }) => {
  const content = {
    en: {
      tag: 'Instagram Feed & Social Proof',
      title: 'Join 7,990+ Followers on Instagram',
      sub: 'Watch daily salon transformations, client testimonials, student practical videos, and bridal BTS in Sahnewal.',
      followBtn: 'Follow on Instagram',
      postsLabel: 'Posts',
      followersLabel: 'Followers',
      followingLabel: 'Following',
      whyTitle: 'Why Choose Royal Salon & Training Institute?',
      whySubtitle: 'The benchmark of beauty craftsmanship and hair styling excellence in Sahnewal.',
    },
    pa: {
      tag: 'ਇੰਸਟਾਗ੍ਰਾਮ ਕਮਿਊਨਿਟੀ',
      title: 'ਇੰਸਟਾਗ੍ਰਾਮ \'ਤੇ ਸਾਡੇ 7,990+ ਫਾਲੋਅਰਜ਼ ਨਾਲ ਜੁੜੋ',
      sub: 'ਹਰ ਰੋਜ਼ ਨਵੇਂ ਹੇਅਰ ਸਟਾਈਲ, ਬ੍ਰਾਈਡਲ ਮੇਕਅੱਪ ਵੀਡੀਓਜ਼ ਅਤੇ ਸਟੂਡੈਂਟ ਟ੍ਰੇਨਿੰਗ ਦੇ ਲਾਈਵ ਨਤੀਜੇ ਦੇਖੋ।',
      followBtn: 'ਇੰਸਟਾਗ੍ਰਾਮ \'ਤੇ ਫਾਲੋ ਕਰੋ',
      postsLabel: 'ਪੋਸਟਾਂ',
      followersLabel: 'ਫਾਲੋਅਰਜ਼',
      followingLabel: 'ਫਾਲੋਇੰਗ',
      whyTitle: 'ਰਾਇਲ ਸੈਲੂਨ ਕਿਉਂ ਚੁਣੋ?',
      whySubtitle: 'ਸਾਹਨੇਵਾਲ ਵਿੱਚ ਭਰੋਸੇਮੰਦ ਅਤੇ ਪ੍ਰੋਫੈਸ਼ਨਲ ਸੈਲੂਨ ਅਤੇ ਅਕੈਡਮੀ।',
    },
    hi: {
      tag: 'इंस्टाग्राम कम्युनिटी',
      title: 'इंस्टाग्राम पर 7,990+ फॉलोअर्स के साथ जुड़ें',
      sub: 'रोजाना लेटेस्ट हेयरस्टाइल, ब्राइडल मेकअप और स्टूडेंट ट्रेनिंग वीडियो देखें।',
      followBtn: 'इंस्टाग्राम पर फॉलो करें',
      postsLabel: 'पोस्ट्स',
      followersLabel: 'फॉलोअर्स',
      followingLabel: 'फॉलोइंग',
      whyTitle: 'रॉयल सैलून क्यों चुनें?',
      whySubtitle: 'साहनेवाल में बेहतरीन ब्यूटी सर्विसेज और विश्वसनीय ट्रेनिंग इंस्टीट्यूट।',
    }
  };

  const t = content[currentLang];

  const featuredTags = [
    '#Dermaplaning',
    '#StudentTraining',
    '#PartyMakeup',
    '#GentsHaircut',
    '#HairStyling',
    '#BridalArtistry',
    '#SahnewalSalon'
  ];

  return (
    <section className="py-20 bg-[#FDFCF8] border-b border-[#E5E1D8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Why Choose Royal Salon Grid */}
        <div className="mb-20">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <div className="inline-block">
              <span className="font-sans text-[11px] uppercase tracking-[0.25em] bg-black text-white px-3 py-1 font-semibold">
                {t.whyTitle}
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-['Playfair_Display',serif] text-[#1C1C1C] uppercase tracking-tight">
              {t.whySubtitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_US.map((item, idx) => {
              const title = currentLang === 'pa' ? item.titlePa : currentLang === 'hi' ? item.titleHi : item.title;
              return (
                <div
                  key={idx}
                  className="bg-white border border-[#E5E1D8] p-6 space-y-3 hover:border-[#1C1C1C] transition-colors shadow-sm"
                >
                  <div className="w-10 h-10 bg-[#1C1C1C] text-[#C5A35D] flex items-center justify-center">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <h3 className="font-['Playfair_Display',serif] text-base font-bold text-[#1C1C1C]">{title}</h3>
                  <p className="font-sans text-xs text-[#6B665A] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Instagram Profile Card Showcase */}
        <div className="bg-[#FAF8F3] border border-[#E5E1D8] p-6 sm:p-10 shadow-sm relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Left: Instagram Profile Header */}
            <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <div className="relative">
                  <div className="w-20 h-20 p-1 bg-[#1C1C1C] shadow-md">
                    <div className="w-full h-full bg-[#FDFCF8] border border-[#C5A35D] flex items-center justify-center overflow-hidden">
                      <span className="font-['Cinzel',serif] text-xl font-black text-[#1C1C1C]">RS</span>
                    </div>
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-[#C5A35D] text-black flex items-center justify-center border-2 border-white">
                    <CheckCircle className="w-3.5 h-3.5 fill-black text-[#C5A35D]" />
                  </div>
                </div>

                <div>
                  <h3 className="font-['Playfair_Display',serif] text-xl sm:text-2xl font-bold text-[#1C1C1C] flex items-center gap-2 justify-center lg:justify-start">
                    <span>{SALON_INFO.instagramStats.handle}</span>
                  </h3>
                  <p className="font-sans text-xs text-[#6B665A] font-medium">{SALON_INFO.instagramStats.name}</p>
                  <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-[#1C1C1C] bg-[#E5E1D8] px-2 py-0.5 mt-1 inline-block">
                    {SALON_INFO.instagramStats.category}
                  </span>
                </div>
              </div>

              {/* Instagram Stats Counter */}
              <div className="flex items-center justify-around sm:justify-start sm:gap-8 py-3 border-y border-[#E5E1D8]">
                <div className="text-center sm:text-left">
                  <div className="font-['Playfair_Display',serif] text-xl font-bold text-[#1C1C1C]">{SALON_INFO.instagramStats.posts}</div>
                  <div className="font-sans text-[11px] uppercase tracking-wider text-[#6B665A]">{t.postsLabel}</div>
                </div>
                <div className="text-center sm:text-left">
                  <div className="font-['Playfair_Display',serif] text-xl font-bold text-[#C5A35D]">{SALON_INFO.instagramStats.followers}</div>
                  <div className="font-sans text-[11px] uppercase tracking-wider text-[#6B665A]">{t.followersLabel}</div>
                </div>
                <div className="text-center sm:text-left">
                  <div className="font-['Playfair_Display',serif] text-xl font-bold text-[#1C1C1C]">{SALON_INFO.instagramStats.following}</div>
                  <div className="font-sans text-[11px] uppercase tracking-wider text-[#6B665A]">{t.followingLabel}</div>
                </div>
              </div>

              {/* Bio Highlights */}
              <div className="font-sans text-xs text-[#4A463F] space-y-1">
                <p className="font-bold text-[#1C1C1C] tracking-wide">ROYAL SALON & TRAINING INSTITUTE</p>
                <p>✦ Unisex Salon & Professional Academy in Sahnewal, Punjab</p>
                <p>✦ Bridal & Party Makeup • Modern Haircuts & Fades • Dermaplaning</p>
                <p>📍 Main Market, Sahnewal | 📞 {SALON_INFO.phones[0]} | {SALON_INFO.phones[1]}</p>
              </div>

              {/* Hashtag Chips */}
              <div className="flex flex-wrap gap-1.5 justify-center lg:justify-start pt-1">
                {featuredTags.map((tag, idx) => (
                  <span key={idx} className="font-sans text-[10px] font-bold text-[#1C1C1C] bg-white border border-[#E5E1D8] px-2 py-0.5">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Follow Button */}
              <div className="pt-2">
                <a
                  href={SALON_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="instagram-spotlight-follow-btn"
                  className="inline-flex items-center gap-2 bg-[#1C1C1C] hover:bg-black text-white font-sans font-bold text-xs uppercase tracking-[0.15em] px-6 py-3.5 shadow-sm transition-all"
                >
                  <Instagram className="w-4 h-4 text-[#C5A35D]" />
                  <span>{t.followBtn}</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-1 opacity-80" />
                </a>
              </div>
            </div>

            {/* Right: Instagram Photos Grid Preview */}
            <div className="lg:col-span-6 grid grid-cols-3 gap-2.5">
              {[
                { img: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=400&q=80', label: 'Bridal' },
                { img: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=400&q=80', label: 'Haircut' },
                { img: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=400&q=80', label: 'Styling' },
                { img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=400&q=80', label: 'Dermaplaning' },
                { img: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=400&q=80', label: 'Party Makeup' },
                { img: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=400&q=80', label: 'Students' }
              ].map((item, i) => (
                <a
                  key={i}
                  href={SALON_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative h-28 sm:h-36 overflow-hidden bg-[#F3F0E9] border border-[#E5E1D8] block"
                >
                  <img
                    src={item.img}
                    alt={item.label}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Instagram className="w-5 h-5 text-white" />
                  </div>
                  <div className="absolute bottom-1 left-1.5 right-1.5">
                    <span className="font-sans text-[9px] font-bold uppercase tracking-wider text-white bg-black/80 px-1.5 py-0.5">
                      {item.label}
                    </span>
                  </div>
                </a>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

