import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, User, Phone, Sparkles, MessageCircle, GraduationCap, CheckCircle2, Scissors } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { Language } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLang: Language;
  initialService?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  currentLang,
  initialService = ''
}) => {
  const [bookingType, setBookingType] = useState<'service' | 'course'>('service');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedItem, setSelectedItem] = useState(initialService || '');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('11:00 AM');
  const [notes, setNotes] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  useEffect(() => {
    if (initialService) {
      setSelectedItem(initialService);
      // If initial service contains diploma/course, switch type to course
      if (initialService.toLowerCase().includes('course') || initialService.toLowerCase().includes('diploma') || initialService.toLowerCase().includes('academy')) {
        setBookingType('course');
      } else {
        setBookingType('service');
      }
    }
  }, [initialService, isOpen]);

  if (!isOpen) return null;

  const timeSlots = [
    '09:30 AM', '10:30 AM', '11:30 AM', '12:30 PM',
    '02:00 PM', '03:30 PM', '05:00 PM', '06:30 PM', '07:30 PM'
  ];

  const handleSubmit = (sendViaWhatsApp: boolean) => {
    if (!name || !phone) {
      alert(currentLang === 'pa' ? 'ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਨਾਮ ਅਤੇ ਫੋਨ ਨੰਬਰ ਦਰਜ ਕਰੋ' : currentLang === 'hi' ? 'कृपया अपना नाम और फोन नंबर दर्ज करें' : 'Please enter your name and phone number');
      return;
    }

    const ref = 'RS-' + Math.floor(100000 + Math.random() * 900000);
    setBookingRef(ref);

    if (sendViaWhatsApp) {
      const msg = `*Royal Salon & Training Institute Sahnewal*%0A*New Booking / Inquiry*%0A%0A*Ref:* ${ref}%0A*Type:* ${bookingType === 'service' ? 'Salon Service' : 'Institute Course'}%0A*Name:* ${name}%0A*Phone:* ${phone}%0A*Selection:* ${selectedItem || 'General Consultation'}%0A*Date:* ${date || 'Earliest available'}%0A*Preferred Time:* ${timeSlot}%0A*Notes:* ${notes || 'None'}`;
      window.open(`https://wa.me/${SALON_INFO.whatsapp}?text=${msg}`, '_blank');
    }

    setIsSuccess(true);
  };

  const handleReset = () => {
    setIsSuccess(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-lg bg-[#FDFCF8] border border-[#1C1C1C] p-6 sm:p-8 shadow-2xl my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-white text-[#1C1C1C] hover:bg-black hover:text-white border border-[#E5E1D8] transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="text-center py-8 space-y-4 font-sans">
            <div className="w-14 h-14 bg-black text-[#C5A35D] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-2xl font-bold font-['Playfair_Display',serif] text-[#1C1C1C] uppercase">
              {currentLang === 'pa' ? 'ਬੁਕਿੰਗ ਬੇਨਤੀ ਪ੍ਰਾਪਤ ਹੋਈ!' : currentLang === 'hi' ? 'बुकिंग अनुरोध प्राप्त हुआ!' : 'Request Received Successfully!'}
            </h3>

            <div className="bg-[#FAF8F3] p-4 border border-[#E5E1D8] text-xs text-[#1C1C1C] space-y-2 text-left">
              <div className="flex justify-between border-b border-[#E5E1D8] pb-1.5">
                <span className="text-[#6B665A]">Reference ID:</span>
                <span className="font-mono font-bold text-[#1C1C1C]">{bookingRef}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B665A]">Customer:</span>
                <span className="font-semibold text-[#1C1C1C]">{name} ({phone})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B665A]">Selected Item:</span>
                <span className="font-semibold text-[#C5A35D]">{selectedItem || 'General Appointment'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B665A]">Date & Slot:</span>
                <span className="font-semibold text-[#1C1C1C]">{date || 'Today'} at {timeSlot}</span>
              </div>
            </div>

            <p className="text-xs text-[#6B665A] leading-relaxed">
              {currentLang === 'pa'
                ? 'ਰਾਇਲ ਸੈਲੂਨ ਦੀ ਟੀਮ ਜਲਦੀ ਹੀ ਤੁਹਾਡੀ ਅਪਾਇੰਟਮੈਂਟ ਦੀ ਪੁਸ਼ਟੀ ਕਰਨ ਲਈ ਕਾਲ/ਵਟਸਐਪ ਕਰੇਗੀ।'
                : currentLang === 'hi'
                ? 'रॉयल सैलून की टीम जल्द ही आपकी अपॉइंटमेंट कन्फर्म करने के लिए संपर्क करेगी।'
                : 'Our team in Sahnewal will confirm your appointment shortly. You can also visit us directly at Main Market, Sahnewal.'}
            </p>

            <button
              onClick={handleReset}
              className="w-full py-3 bg-[#1C1C1C] hover:bg-black text-white font-bold text-xs uppercase tracking-[0.15em] transition-colors cursor-pointer"
            >
              Done / ਠੀਕ ਹੈ
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            {/* Header */}
            <div>
              <div className="inline-block mb-2">
                <span className="font-sans text-[10px] uppercase tracking-[0.2em] bg-black text-white px-2.5 py-0.5 font-semibold">
                  Royal Salon & Training Institute
                </span>
              </div>
              <h3 className="text-2xl font-bold font-['Playfair_Display',serif] text-[#1C1C1C] uppercase tracking-tight">
                {currentLang === 'pa' ? 'ਅਪਾਇੰਟਮੈਂਟ ਜਾਂ ਕੋਰਸ ਬੁਕਿੰਗ' : currentLang === 'hi' ? 'अपॉइंटमेंट या कोर्स बुकिंग' : 'Book Appointment / Course'}
              </h3>
              <p className="text-xs text-[#6B665A] font-sans mt-0.5">
                Main Market, Sahnewal, Punjab • Quick response guaranteed
              </p>
            </div>

            {/* Type selector: Salon Service vs Institute Course */}
            <div className="grid grid-cols-2 gap-2 bg-[#FAF8F3] p-1 border border-[#E5E1D8]">
              <button
                type="button"
                onClick={() => setBookingType('service')}
                className={`py-2 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  bookingType === 'service'
                    ? 'bg-[#1C1C1C] text-white shadow-xs'
                    : 'text-[#6B665A] hover:text-[#1C1C1C]'
                }`}
              >
                <Scissors className="w-3.5 h-3.5" />
                <span>Salon Service</span>
              </button>
              <button
                type="button"
                onClick={() => setBookingType('course')}
                className={`py-2 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  bookingType === 'course'
                    ? 'bg-[#1C1C1C] text-white shadow-xs'
                    : 'text-[#6B665A] hover:text-[#1C1C1C]'
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Institute Course</span>
              </button>
            </div>

            {/* Form Fields */}
            <div className="space-y-3.5 text-xs font-sans">
              
              {/* Full Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#1C1C1C] font-semibold uppercase tracking-wider text-[11px] mb-1 flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-[#C5A35D]" />
                    <span>Your Name *</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#FAF8F3] border border-[#E5E1D8] px-3.5 py-2.5 text-[#1C1C1C] placeholder-[#9E988A] focus:outline-none focus:border-[#1C1C1C]"
                  />
                </div>

                <div>
                  <label className="block text-[#1C1C1C] font-semibold uppercase tracking-wider text-[11px] mb-1 flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-[#C5A35D]" />
                    <span>Phone / WhatsApp *</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 98728XXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#FAF8F3] border border-[#E5E1D8] px-3.5 py-2.5 text-[#1C1C1C] placeholder-[#9E988A] focus:outline-none focus:border-[#1C1C1C]"
                  />
                </div>
              </div>

              {/* Service / Course selection dropdown */}
              <div>
                <label className="block text-[#1C1C1C] font-semibold uppercase tracking-wider text-[11px] mb-1">
                  {bookingType === 'service' ? 'Select Service / Look' : 'Select Institute Course'}
                </label>
                <select
                  value={selectedItem}
                  onChange={(e) => setSelectedItem(e.target.value)}
                  className="w-full bg-[#FAF8F3] border border-[#E5E1D8] px-3.5 py-2.5 text-[#1C1C1C] focus:outline-none focus:border-[#1C1C1C]"
                >
                  <option value="">-- Choose Option --</option>
                  {bookingType === 'service' ? (
                    <>
                      <optgroup label="Ladies Services">
                        <option value="Royal Bridal HD & Airbrush Makeup">Royal Bridal HD & Airbrush Makeup</option>
                        <option value="Celebrity Party Makeup">Celebrity Party Makeup</option>
                        <option value="Dermaplaning & Hydra Glow Facial">Dermaplaning & Hydra Glow Facial</option>
                        <option value="Designer Balayage & Hair Color">Designer Balayage & Hair Color</option>
                        <option value="Keratin / Botoplex Treatment">Keratin / Botoplex Treatment</option>
                        <option value="Ladies Grooming & Waxing">Ladies Grooming & Waxing</option>
                      </optgroup>
                      <optgroup label="Gents Services">
                        <option value="Modern Skin Fade Haircut">Modern Skin Fade Haircut</option>
                        <option value="Royal Beard Sculpting & Spa">Royal Beard Sculpting & Spa</option>
                        <option value="Gents D-Tan & O3+ Facial">Gents D-Tan & O3+ Facial</option>
                        <option value="Royal Groom Pre-Wedding Package">Royal Groom Pre-Wedding Package</option>
                        <option value="Hair Spa & Dandruff Treatment">Hair Spa & Dandruff Treatment</option>
                      </optgroup>
                    </>
                  ) : (
                    <>
                      <option value="Master Cosmetology Diploma (6 Months)">Master Cosmetology Diploma (6 Months)</option>
                      <option value="Royal Bridal & Party Makeup Course (2 Months)">Royal Bridal & Party Makeup Course (2 Months)</option>
                      <option value="Modern Haircutting & Barbering Masterclass (3 Months)">Modern Haircutting & Barbering Masterclass (3 Months)</option>
                      <option value="Free Demo Class Inquiry">Free Demo Class Inquiry</option>
                    </>
                  )}
                </select>
              </div>

              {/* Date & Time Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#1C1C1C] font-semibold uppercase tracking-wider text-[11px] mb-1 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#C5A35D]" />
                    <span>Preferred Date</span>
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-[#FAF8F3] border border-[#E5E1D8] px-3.5 py-2.5 text-[#1C1C1C] focus:outline-none focus:border-[#1C1C1C]"
                  />
                </div>

                <div>
                  <label className="block text-[#1C1C1C] font-semibold uppercase tracking-wider text-[11px] mb-1 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#C5A35D]" />
                    <span>Preferred Time Slot</span>
                  </label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full bg-[#FAF8F3] border border-[#E5E1D8] px-3.5 py-2.5 text-[#1C1C1C] focus:outline-none focus:border-[#1C1C1C]"
                  >
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Additional notes */}
              <div>
                <label className="block text-[#1C1C1C] font-semibold uppercase tracking-wider text-[11px] mb-1">
                  Special Notes / Any Reference (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Reference photo from Instagram or urgent wedding date"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-[#FAF8F3] border border-[#E5E1D8] px-3.5 py-2.5 text-[#1C1C1C] placeholder-[#9E988A] focus:outline-none focus:border-[#1C1C1C]"
                />
              </div>

            </div>

            {/* Action Buttons */}
            <div className="space-y-2.5 pt-2">
              <button
                type="button"
                onClick={() => handleSubmit(true)}
                id="modal-submit-whatsapp-btn"
                className="w-full py-3.5 px-4 bg-[#1C1C1C] hover:bg-black text-white font-bold text-xs uppercase tracking-[0.15em] shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <MessageCircle className="w-4 h-4 text-[#C5A35D]" />
                <span>Confirm & Send on WhatsApp (Instant)</span>
              </button>

              <button
                type="button"
                onClick={() => handleSubmit(false)}
                id="modal-submit-direct-btn"
                className="w-full py-2.5 px-4 bg-white hover:bg-[#FAF8F3] border border-[#E5E1D8] text-[#1C1C1C] font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                Submit Request Directly
              </button>
            </div>

            <div className="text-center text-[11px] text-[#6B665A] font-sans">
              Direct Inquiries: {SALON_INFO.phones[0]} | {SALON_INFO.phones[1]}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

