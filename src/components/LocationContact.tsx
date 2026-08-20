import React, { useState } from 'react';
import { MapPin, Phone, Instagram, Clock, MessageCircle, CheckCircle2, Navigation } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { Language } from '../types';

interface LocationContactProps {
  currentLang: Language;
}

export const LocationContact: React.FC<LocationContactProps> = ({ currentLang }) => {
  const [quickName, setQuickName] = useState('');
  const [quickPhone, setQuickPhone] = useState('');
  const [quickMsg, setQuickMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const content = {
    en: {
      tag: 'Sahnewal Location & Inquiries',
      title: 'Visit Our Salon & Academy',
      sub: 'Conveniently located in the heart of Main Market, Sahnewal, Punjab. Stop by or get in touch for appointments, styling consultations, or academy enrollments.',
      addressTitle: 'Salon & Academy Address',
      callTitle: 'Direct Contact Numbers',
      hoursTitle: 'Opening Hours',
      hoursDesc: 'Monday to Sunday: 9:00 AM - 8:30 PM (Open 7 Days)',
      formTitle: 'Send an Inquiry',
      sendBtn: 'Send Message via WhatsApp',
      mapDirections: 'Open in Google Maps',
    },
    pa: {
      tag: 'ਸਾਹਨੇਵਾਲ ਵਿੱਚ ਸਾਡਾ ਪਤਾ',
      title: 'ਲੋਕੇਸ਼ਨ ਅਤੇ ਸੰਪਰਕ ਜਾਣਕਾਰੀ',
      sub: 'ਮੇਨ ਮਾਰਕੀਟ, ਸਾਹਨੇਵਾਲ, ਪੰਜਾਬ ਵਿੱਚ ਸਥਿਤ। ਅਪਾਇੰਟਮੈਂਟ ਜਾਂ ਬਿਊਟੀ ਕੋਰਸ ਦੀ ਜਾਣਕਾਰੀ ਲਈ ਸਿੱਧਾ ਸੰਪਰਕ ਕਰੋ।',
      addressTitle: 'ਸੈਲੂਨ ਅਤੇ ਅਕੈਡਮੀ ਦਾ ਪਤਾ',
      callTitle: 'ਸੰਪਰਕ ਨੰਬਰ',
      hoursTitle: 'ਖੁੱਲ੍ਹਣ ਦਾ ਸਮਾਂ',
      hoursDesc: 'ਸੋਮਵਾਰ ਤੋਂ ਐਤਵਾਰ: ਸਵੇਰੇ 9:00 ਵਜੇ ਤੋਂ ਰਾਤ 8:30 ਵਜੇ ਤੱਕ (ਹਫ਼ਤੇ ਦੇ 7 ਦਿਨ)',
      formTitle: 'ਸਾਨੂੰ ਸੁਨੇਹਾ ਭੇਜੋ',
      sendBtn: 'ਵਟਸਐਪ ਰਾਹੀਂ ਸੁਨੇਹਾ ਭੇਜੋ',
      mapDirections: 'ਗੂਗਲ ਮੈਪਸ ਤੇ ਦਿਸ਼ਾਵਾਂ ਦੇਖੋ',
    },
    hi: {
      tag: 'साहनेवाल में हमारा पता',
      title: 'लोकेशन और संपर्क विवरण',
      sub: 'मेन मार्केट, साहनेवाल, पंजाब में स्थित। अपॉइंटमेंट या ब्यूटी कोर्स की जानकारी के लिए संपर्क करें।',
      addressTitle: 'सैलून व अकादमी का पता',
      callTitle: 'संपर्क नंबर',
      hoursTitle: 'खुलने का समय',
      hoursDesc: 'सोमवार से रविवार: सुबह 9:00 बजे से रात 8:30 बजे तक (7 दिन खुला)',
      formTitle: 'डायरेक्ट संदेश भेजें',
      sendBtn: 'व्हाट्सएप से संदेश भेजें',
      mapDirections: 'गूगल मैप्स पर देखें',
    }
  };

  const t = content[currentLang];

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickName || !quickPhone) return;

    const message = `*Inquiry from Royal Salon Website*%0A*Name:* ${quickName}%0A*Phone:* ${quickPhone}%0A*Message:* ${quickMsg || 'General Query'}`;
    window.open(`https://wa.me/${SALON_INFO.whatsapp}?text=${message}`, '_blank');
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 bg-[#FDFCF8] border-b border-[#E5E1D8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-block">
            <span className="font-sans text-[11px] uppercase tracking-[0.25em] bg-black text-white px-3 py-1 font-semibold">
              {t.tag}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Playfair_Display',serif] text-[#1C1C1C] uppercase tracking-tight">
            {t.title}
          </h2>

          <p className="text-[#6B665A] text-sm sm:text-base leading-relaxed font-sans max-w-2xl mx-auto">
            {t.sub}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Info Cards (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Address Card */}
              <div className="bg-white border border-[#E5E1D8] p-6 space-y-3 shadow-sm hover:border-[#1C1C1C] transition-colors">
                <div className="w-10 h-10 bg-[#1C1C1C] text-[#C5A35D] flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-['Playfair_Display',serif] text-base font-bold text-[#1C1C1C]">{t.addressTitle}</h3>
                  <p className="font-sans text-xs text-[#6B665A] mt-1 font-medium">{SALON_INFO.address}</p>
                </div>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent('Royal Salon, Main Market, Sahnewal, Punjab')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-sans text-xs text-[#1C1C1C] hover:text-[#C5A35D] font-bold uppercase tracking-wider"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#C5A35D]" />
                  <span>{t.mapDirections}</span>
                </a>
              </div>

              {/* Call Numbers Card */}
              <div className="bg-white border border-[#E5E1D8] p-6 space-y-3 shadow-sm hover:border-[#1C1C1C] transition-colors">
                <div className="w-10 h-10 bg-[#1C1C1C] text-[#C5A35D] flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-['Playfair_Display',serif] text-base font-bold text-[#1C1C1C]">{t.callTitle}</h3>
                  <div className="mt-2 space-y-1">
                    <a
                      href={`tel:${SALON_INFO.phones[0]}`}
                      className="text-sm font-bold text-[#1C1C1C] hover:text-[#C5A35D] flex items-center gap-1.5 font-sans"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#C5A35D]" /> {SALON_INFO.phones[0]}
                    </a>
                    <a
                      href={`tel:${SALON_INFO.phones[1]}`}
                      className="text-sm font-bold text-[#1C1C1C] hover:text-[#C5A35D] flex items-center gap-1.5 font-sans"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#C5A35D]" /> {SALON_INFO.phones[1]}
                    </a>
                  </div>
                </div>
              </div>

              {/* Hours Card */}
              <div className="bg-white border border-[#E5E1D8] p-6 space-y-3 shadow-sm hover:border-[#1C1C1C] transition-colors">
                <div className="w-10 h-10 bg-[#1C1C1C] text-[#C5A35D] flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-['Playfair_Display',serif] text-base font-bold text-[#1C1C1C]">{t.hoursTitle}</h3>
                  <p className="font-sans text-xs text-[#6B665A] mt-1">{t.hoursDesc}</p>
                </div>
              </div>

              {/* Instagram Card */}
              <div className="bg-white border border-[#E5E1D8] p-6 space-y-3 shadow-sm hover:border-[#1C1C1C] transition-colors">
                <div className="w-10 h-10 bg-[#1C1C1C] text-[#C5A35D] flex items-center justify-center">
                  <Instagram className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-['Playfair_Display',serif] text-base font-bold text-[#1C1C1C]">Instagram Profile</h3>
                  <p className="font-sans text-xs text-[#6B665A] mt-1">@{SALON_INFO.instagram}</p>
                </div>
                <a
                  href={SALON_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-sans text-xs text-[#1C1C1C] hover:text-[#C5A35D] font-bold uppercase tracking-wider"
                >
                  <span>Open Instagram App</span>
                </a>
              </div>

            </div>

            {/* Interactive Location Guidance Visual Box */}
            <div className="bg-[#FAF8F3] border border-[#E5E1D8] p-6 relative overflow-hidden">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="font-['Playfair_Display',serif] text-base font-bold text-[#1C1C1C]">Main Market, Sahnewal</h4>
                  <p className="font-sans text-xs text-[#6B665A] mt-1">
                    Easily accessible landmark in Sahnewal with ample nearby parking for 2-wheelers & 4-wheelers.
                  </p>
                </div>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent('Main Market, Sahnewal, Punjab')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 bg-[#1C1C1C] hover:bg-black text-white font-sans font-bold text-xs uppercase tracking-[0.15em] px-5 py-3 flex items-center gap-2 shadow-sm"
                >
                  <Navigation className="w-4 h-4 text-[#C5A35D]" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right Quick Inquiry Form (5 Cols) */}
          <div className="lg:col-span-5 bg-white border border-[#E5E1D8] p-6 sm:p-8 shadow-sm">
            <h3 className="text-xl font-bold font-['Playfair_Display',serif] text-[#1C1C1C] uppercase tracking-tight">
              {t.formTitle}
            </h3>
            <p className="font-sans text-xs text-[#6B665A] mt-1 mb-6">
              Have a question about bridal bookings or academy admission? Message us directly.
            </p>

            {submitted ? (
              <div className="text-center py-6 space-y-3">
                <div className="w-12 h-12 bg-black text-[#C5A35D] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="font-['Playfair_Display',serif] text-lg font-bold text-[#1C1C1C]">Message Dispatched!</h4>
                <p className="font-sans text-xs text-[#6B665A]">
                  Thank you! We will reply to your query promptly.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setQuickName(''); setQuickPhone(''); setQuickMsg(''); }}
                  className="font-sans text-xs text-[#1C1C1C] underline font-bold uppercase tracking-wider"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleQuickSubmit} className="space-y-4 text-xs font-sans">
                <div>
                  <label className="block text-[#1C1C1C] font-semibold uppercase tracking-wider text-[11px] mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={quickName}
                    onChange={(e) => setQuickName(e.target.value)}
                    className="w-full bg-[#FAF8F3] border border-[#E5E1D8] px-3.5 py-3 text-[#1C1C1C] placeholder-[#9E988A] focus:outline-none focus:border-[#1C1C1C]"
                  />
                </div>

                <div>
                  <label className="block text-[#1C1C1C] font-semibold uppercase tracking-wider text-[11px] mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="Your mobile number"
                    value={quickPhone}
                    onChange={(e) => setQuickPhone(e.target.value)}
                    className="w-full bg-[#FAF8F3] border border-[#E5E1D8] px-3.5 py-3 text-[#1C1C1C] placeholder-[#9E988A] focus:outline-none focus:border-[#1C1C1C]"
                  />
                </div>

                <div>
                  <label className="block text-[#1C1C1C] font-semibold uppercase tracking-wider text-[11px] mb-1">Your Message / Query</label>
                  <textarea
                    rows={3}
                    placeholder="e.g. Bridal makeup availability or course fee structure"
                    value={quickMsg}
                    onChange={(e) => setQuickMsg(e.target.value)}
                    className="w-full bg-[#FAF8F3] border border-[#E5E1D8] px-3.5 py-3 text-[#1C1C1C] placeholder-[#9E988A] focus:outline-none focus:border-[#1C1C1C] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  id="contact-form-submit-btn"
                  className="w-full py-3.5 bg-[#1C1C1C] hover:bg-black text-white font-bold text-xs uppercase tracking-[0.15em] shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-[#C5A35D]" />
                  <span>{t.sendBtn}</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};

