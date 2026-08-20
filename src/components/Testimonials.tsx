import React from 'react';
import { Star, Quote, MessageSquare } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/salonData';
import { Language } from '../types';

interface TestimonialsProps {
  currentLang: Language;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ currentLang }) => {
  const content = {
    en: {
      tag: 'Client Voices & Reviews',
      title: 'Loved by Sahnewal & Beyond',
      sub: 'Hear what our bridal clients, grooming regulars, and academy graduates have to say about Royal Salon & Training Institute.'
    },
    pa: {
      tag: 'ਗਾਹਕਾਂ ਦੇ ਵਿਚਾਰ ਅਤੇ ਰੀਵਿਊ',
      title: 'ਸਾਹਨੇਵਾਲ ਦੇ ਲੋਕਾਂ ਦਾ ਭਰੋਸਾ',
      sub: 'ਸਾਡੇ ਬ੍ਰਾਈਡਲ ਕਲਾਇੰਟਸ, ਹੇਅਰਕੱਟ ਗਾਹਕਾਂ ਅਤੇ ਅਕੈਡਮੀ ਵਿਦਿਆਰਥੀਆਂ ਦੇ ਅਨੁਭਵ।'
    },
    hi: {
      tag: 'क्लाइंट रिव्यूज और अनुभव',
      title: 'साहनेवाल का सबसे पसंदीदा सैलून',
      sub: 'हमारे ब्राइडल क्लाइंट्स और अकादमी के सफल स्टूडेंट्स के अनुभव।'
    }
  };

  const t = content[currentLang];

  return (
    <section className="py-20 bg-[#FAF8F3] border-b border-[#E5E1D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-block">
            <span className="font-sans text-[11px] uppercase tracking-[0.25em] bg-black text-white px-3 py-1 font-semibold">
              {t.tag}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Playfair_Display',serif] text-[#1C1C1C] uppercase tracking-tight">
            {t.title}
          </h2>

          <p className="text-[#6B665A] text-sm sm:text-base font-sans">
            {t.sub}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS_DATA.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-[#E5E1D8] p-6 sm:p-8 flex flex-col justify-between space-y-4 hover:border-[#1C1C1C] transition-colors shadow-sm"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex text-[#C5A35D] gap-0.5">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#C5A35D]" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-[#E5E1D8]" />
                </div>

                <p className="font-sans text-xs sm:text-sm text-[#4A463F] italic leading-relaxed">
                  "{item.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-[#E5E1D8] flex items-center gap-3">
                <img
                  src={item.avatar}
                  alt={item.name}
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 object-cover border border-[#C5A35D]"
                />
                <div>
                  <h4 className="font-['Playfair_Display',serif] text-sm font-bold text-[#1C1C1C]">{item.name}</h4>
                  <p className="font-sans text-[10px] uppercase tracking-widest text-[#C5A35D] font-bold">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

