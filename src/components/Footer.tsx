import React from 'react';
import { Crown, Phone, Instagram, MapPin, Sparkles } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { Language } from '../types';

interface FooterProps {
  currentLang: Language;
  onOpenBooking: (serviceName?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ currentLang, onOpenBooking }) => {
  return (
    <footer className="bg-[#141414] text-[#A6A29A] text-xs pt-16 pb-12 border-t border-[#2A2825]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Col 1: Brand & Bio */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#C5A35D] text-black flex items-center justify-center font-bold">
                <Crown className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-['Cinzel',serif] text-base font-bold text-white tracking-wider">
                  ROYAL SALON
                </h3>
                <p className="text-[10px] text-[#C5A35D] font-bold tracking-[0.2em] uppercase font-sans">
                  & Training Institute
                </p>
              </div>
            </div>

            <p className="text-xs text-[#A6A29A] leading-relaxed font-sans">
              Unisex Salon & Beauty Training Institute in Main Market, Sahnewal, Punjab.
              Expert Haircuts, Bridal Makeup, Dermaplaning, and certified academy programs.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={SALON_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-[#1F1E1B] border border-[#2E2C28] hover:border-[#C5A35D] flex items-center justify-center text-white transition-colors"
                aria-label="Instagram profile"
              >
                <Instagram className="w-4 h-4 text-[#C5A35D]" />
              </a>
              <a
                href={`tel:${SALON_INFO.phones[0]}`}
                className="w-8 h-8 bg-[#1F1E1B] border border-[#2E2C28] hover:border-[#C5A35D] flex items-center justify-center text-white transition-colors"
                aria-label="Call salon"
              >
                <Phone className="w-4 h-4 text-[#C5A35D]" />
              </a>
            </div>
          </div>

          {/* Col 2: Ladies & Gents Services */}
          <div className="space-y-3 font-sans">
            <h4 className="text-xs font-bold text-white tracking-[0.2em] uppercase font-sans pb-1 border-b border-[#2E2C28]">
              Salon Services
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onOpenBooking('Royal Bridal HD & Airbrush Makeup')}
                  className="hover:text-[#C5A35D] transition-colors text-left"
                >
                  • Bridal & HD Airbrush Makeup
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenBooking('Celebrity Party Makeup')}
                  className="hover:text-[#C5A35D] transition-colors text-left"
                >
                  • Celebrity Party Makeup
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenBooking('Modern Skin Fade Haircut')}
                  className="hover:text-[#C5A35D] transition-colors text-left"
                >
                  • Men's Skin Fade & Beard Sculpting
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenBooking('Dermaplaning & Hydra Glow Facial')}
                  className="hover:text-[#C5A35D] transition-colors text-left"
                >
                  • Clinical Dermaplaning Skincare
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenBooking('Designer Balayage & Hair Color')}
                  className="hover:text-[#C5A35D] transition-colors text-left"
                >
                  • Designer Balayage & Highlights
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenBooking('Keratin / Botoplex Treatment')}
                  className="hover:text-[#C5A35D] transition-colors text-left"
                >
                  • Keratin, Botoplex & Nanoplastia
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Training Institute Courses */}
          <div className="space-y-3 font-sans">
            <h4 className="text-xs font-bold text-white tracking-[0.2em] uppercase font-sans pb-1 border-b border-[#2E2C28]">
              Training Institute
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onOpenBooking('Master Cosmetology Diploma (6 Months)')}
                  className="hover:text-[#C5A35D] transition-colors text-left"
                >
                  • Professional Cosmetology Diploma
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenBooking('Royal Bridal & Party Makeup Course (2 Months)')}
                  className="hover:text-[#C5A35D] transition-colors text-left"
                >
                  • Certified Bridal & Party Makeup Course
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenBooking('Modern Haircutting & Barbering Masterclass (3 Months)')}
                  className="hover:text-[#C5A35D] transition-colors text-left"
                >
                  • Haircutting & Modern Barbering
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenBooking('Free Demo Class Inquiry')}
                  className="hover:text-[#C5A35D] transition-colors text-left"
                >
                  • Free Demo Class & Counseling
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Hours */}
          <div className="space-y-3 font-sans">
            <h4 className="text-xs font-bold text-white tracking-[0.2em] uppercase font-sans pb-1 border-b border-[#2E2C28]">
              Contact & Hours
            </h4>
            <div className="space-y-2 text-xs">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C5A35D] shrink-0 mt-0.5" />
                <span>{SALON_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#C5A35D] shrink-0" />
                <a href={`tel:${SALON_INFO.phones[0]}`} className="hover:underline text-white font-medium">
                  {SALON_INFO.phones[0]}
                </a>
                <span>/</span>
                <a href={`tel:${SALON_INFO.phones[1]}`} className="hover:underline text-white font-medium">
                  {SALON_INFO.phones[1]}
                </a>
              </p>
              <p className="text-[#A6A29A]">
                🕒 Mon - Sun: 9:00 AM - 8:30 PM (Everyday)
              </p>
              <p className="text-[#C5A35D]">
                📸 Instagram: @royal_salonunisex
              </p>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-[#2A2825] flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-[#6E6B64] font-sans">
          <p>© {new Date().getFullYear()} ROYAL SALON & TRAINING INSTITUTE. All rights reserved.</p>
          <p className="flex items-center justify-center gap-1 text-[11px] uppercase tracking-wider">
            <span>Beauty • Hair • Makeup • Grooming • Training</span>
            <span className="text-[#C5A35D]">• Sahnewal, Punjab</span>
          </p>
        </div>

      </div>
    </footer>
  );
};

