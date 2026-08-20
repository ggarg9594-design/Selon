import React from 'react';
import { MessageCircle, Calendar } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

interface FloatingActionsProps {
  onOpenBooking: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ onOpenBooking }) => {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      {/* Quick Booking Floating Button */}
      <button
        onClick={onOpenBooking}
        id="floating-book-btn"
        className="flex items-center gap-2 bg-[#1C1C1C] hover:bg-black text-white font-sans font-bold text-xs uppercase tracking-[0.15em] px-4 py-3 border border-[#C5A35D] shadow-xl hover:scale-105 transition-all duration-200 cursor-pointer"
        aria-label="Book Appointment"
      >
        <Calendar className="w-3.5 h-3.5 text-[#C5A35D]" />
        <span className="hidden sm:inline">Book Appointment</span>
        <span className="sm:hidden">Book</span>
      </button>

      {/* WhatsApp Floating Button */}
      <a
        href={`https://wa.me/${SALON_INFO.whatsapp}?text=Hello%20Royal%20Salon,%20I%20want%20to%20book%20an%20appointment/course`}
        target="_blank"
        rel="noopener noreferrer"
        id="floating-whatsapp-btn"
        className="flex items-center justify-center w-11 h-11 bg-[#1C1C1C] hover:bg-black text-[#25D366] border border-[#E5E1D8] shadow-xl hover:scale-110 transition-transform duration-200"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-5 h-5 fill-current" />
      </a>
    </div>
  );
};

