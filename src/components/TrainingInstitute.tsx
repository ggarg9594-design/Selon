import React from 'react';
import { GraduationCap, Award, CheckCircle, ArrowRight, Sparkles, Phone } from 'lucide-react';
import { COURSES_DATA, SALON_INFO } from '../data/salonData';
import { CourseItem, Language } from '../types';

interface TrainingInstituteProps {
  currentLang: Language;
  onInquireCourse: (courseTitle: string) => void;
}

export const TrainingInstitute: React.FC<TrainingInstituteProps> = ({ currentLang, onInquireCourse }) => {
  const content = {
    en: {
      tag: 'Academy & Masterclasses',
      title: 'Royal Beauty & Salon Institute',
      sub: 'Build a rewarding career in the flourishing beauty and salon industry. Learn from experienced master stylists with 100% practical hands-on training on live models in Main Market, Sahnewal.',
      whyAcademy: 'Why Learn at Royal Institute?',
      inquireBtn: 'Apply for Enrollment',
      demoBtn: 'Book Free Demo Class',
      callAdmissions: 'Admissions Desk',
      highlightsTitle: 'Key Academy Highlights',
      highlights: [
        'Complete Practical Learning on Live Models',
        'Bridal, HD Makeup & Hair Chemical Artistry',
        'Authorized Course Completion Certificate',
        'Salon Business Setup & Client Handling Guidance',
        'Flexible Morning & Evening Batches for Boys & Girls'
      ]
    },
    pa: {
      tag: 'ਸਾਹਨੇਵਾਲ ਵਿੱਚ ਪ੍ਰੋਫੈਸ਼ਨਲ ਅਕੈਡਮੀ',
      title: 'ਰਾਇਲ ਬਿਊਟੀ ਅਤੇ ਸੈਲੂਨ ਟ੍ਰੇਨਿੰਗ ਇੰਸਟੀਚਿਊਟ',
      sub: 'ਬਿਊਟੀ ਅਤੇ ਸੈਲੂਨ ਇੰਡਸਟਰੀ ਵਿੱਚ ਆਪਣਾ ਸੁਨਹਿਰੀ ਭਵਿੱਖ ਬਣਾਓ। ਸਾਹਨੇਵਾਲ ਦੇ ਮੇਨ ਮਾਰਕੀਟ ਵਿੱਚ ਲਾਈਵ ਮਾਡਲਾਂ \'ਤੇ 100% ਪ੍ਰੈਕਟੀਕਲ ਸਿਖਲਾਈ ਪ੍ਰਾਪਤ ਕਰੋ।',
      whyAcademy: 'ਰਾਇਲ ਇੰਸਟੀਚਿਊਟ ਕਿਉਂ ਚੁਣੋ?',
      inquireBtn: 'ਦਾਖਲੇ ਲਈ ਸੰਪਰਕ ਕਰੋ',
      demoBtn: 'ਮੁਫ਼ਤ ਡੈਮੋ ਕਲਾਸ ਬੁੱਕ ਕਰੋ',
      callAdmissions: 'ਦਾਖਲਾ ਹੈਲਪਲਾਈਨ',
      highlightsTitle: 'ਅਕੈਡਮੀ ਦੀਆਂ ਮੁੱਖ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ',
      highlights: [
        'ਲਾਈਵ ਮਾਡਲਾਂ ਉੱਤੇ ਪੂਰੀ ਪ੍ਰੈਕਟੀਕਲ ਸਿਖਲਾਈ',
        'ਬ੍ਰਾਈਡਲ, ਐਚਡੀ ਮੇਕਅੱਪ ਅਤੇ ਹੇਅਰ ਕੈਮੀਕਲ ਆਰਟ',
        'ਮਾਨਤਾ ਪ੍ਰਾਪਤ ਕੋਰਸ ਕੰਪਲੀਸ਼ਨ ਸਰਟੀਫਿਕੇਟ',
        'ਆਪਣਾ ਸੈਲੂਨ ਸ਼ੁਰੂ ਕਰਨ ਅਤੇ ਗਾਹਕ ਸੰਭਾਲਣ ਦੀ ਪੂਰੀ ਗਾਈਡੈਂਸ',
        'ਲੜਕੇ ਅਤੇ ਲੜਕੀਆਂ ਲਈ ਵੱਖਰੇ ਸੁਵਿਧਾਜਨਕ ਬੈਚ'
      ]
    },
    hi: {
      tag: 'साहनेवाल में प्रोफेशनल अकादमी',
      title: 'रॉयल ब्यूटी और सैलून ट्रेनिंग इंस्टीट्यूट',
      sub: 'ब्यूटी और सैलून इंडस्ट्री में अपना सफल करियर बनाएं। लाइव मॉडल्स पर 100% प्रैक्टिकल ट्रेनिंग और सर्टिफाइड डिप्लोमा के साथ सीखें।',
      whyAcademy: 'रॉयल इंस्टीट्यूट क्यों चुनें?',
      inquireBtn: 'एडमिशन के लिए अप्लाई करें',
      demoBtn: 'फ्री डेमो क्लास बुक करें',
      callAdmissions: 'एडमिशन हेल्पलाइन',
      highlightsTitle: 'अकादमी की प्रमुख विशेषताएं',
      highlights: [
        'लाइव मॉडल्स पर सम्पूर्ण प्रैक्टिकल ट्रेनिंग',
        'ब्राइडल, एचडी मेकअप और हेयर केमिकल तकनीकें',
        'मान्यता प्राप्त कोर्स कंप्लीशन सर्टिफिकेट',
        'सैलून बिजनेस शुरू करने और क्लाइंट डीलिंग का मार्गदर्शन',
        'लड़के और लड़कियों के लिए सुविधाजनक बैच टाइमिंग्स'
      ]
    }
  };

  const t = content[currentLang];

  const getCourseTitle = (item: CourseItem) => {
    if (currentLang === 'pa') return item.titlePa;
    if (currentLang === 'hi') return item.titleHi;
    return item.title;
  };

  return (
    <section id="institute" className="py-20 bg-[#FAF8F3] border-b border-[#E5E1D8] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-block">
            <span className="font-sans text-[11px] uppercase tracking-[0.25em] bg-black text-white px-3 py-1 font-semibold">
              {t.tag}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Playfair_Display',serif] text-[#1C1C1C] tracking-tight uppercase">
            {t.title}
          </h2>

          <p className="text-[#6B665A] text-sm sm:text-base leading-relaxed font-sans max-w-2xl mx-auto">
            {t.sub}
          </p>
        </div>

        {/* Feature Highlights Grid */}
        <div className="bg-white border border-[#E5E1D8] p-6 sm:p-10 mb-14 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            <div className="md:col-span-7 space-y-4">
              <div className="flex items-center gap-2 text-[#C5A35D] font-sans text-xs font-bold uppercase tracking-widest">
                <Sparkles className="w-4 h-4" />
                <span>{t.whyAcademy}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-[#1C1C1C] font-['Playfair_Display',serif]">
                {currentLang === 'pa'
                  ? 'ਲਾਈਵ ਪ੍ਰੈਕਟੀਕਲ ਨਾਲ ਸਿੱਖੋ ਅਤੇ ਬਣੋ ਪ੍ਰੋਫੈਸ਼ਨਲ'
                  : currentLang === 'hi'
                  ? 'लाइव प्रैक्टिकल से सीखें और बनें ब्यूटी एक्सपर्ट'
                  : 'Empowering the Next Generation of Master Stylists'}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {t.highlights.map((highlight, index) => (
                  <div key={index} className="flex items-start gap-2.5 bg-[#F3F0E9] border border-[#E5E1D8] p-3">
                    <CheckCircle className="w-4 h-4 text-[#C5A35D] shrink-0 mt-0.5" />
                    <span className="font-sans text-xs text-[#4A463F] font-medium leading-snug">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Quick Action Card */}
            <div className="md:col-span-5 bg-[#1C1C1C] text-white p-6 sm:p-8 text-center space-y-4">
              <div className="w-12 h-12 bg-[#C5A35D] text-black mx-auto flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>

              <div>
                <h4 className="font-['Playfair_Display',serif] text-xl font-bold text-white">New Batches Open</h4>
                <p className="font-sans text-xs text-neutral-300 mt-1">Limited admissions per cohort to maintain 1-on-1 mentorship.</p>
              </div>

              <div className="space-y-3 pt-2">
                <button
                  onClick={() => onInquireCourse('General Academy Admission')}
                  className="w-full py-3.5 px-4 bg-[#C5A35D] hover:bg-[#B8934A] text-black font-sans uppercase tracking-[0.2em] font-bold text-xs shadow-sm transition-all cursor-pointer"
                >
                  {t.demoBtn}
                </button>

                <a
                  href={`tel:${SALON_INFO.phones[0]}`}
                  className="w-full py-2.5 px-4 bg-black text-white hover:text-[#C5A35D] font-sans font-semibold text-xs flex items-center justify-center gap-2 border border-neutral-700 transition-colors uppercase tracking-wider"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C5A35D]" />
                  <span>{t.callAdmissions}: {SALON_INFO.phones[0]}</span>
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* Courses Offered Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COURSES_DATA.map((course) => (
            <div
              key={course.id}
              className="bg-white border border-[#E5E1D8] hover:border-[#1C1C1C] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
              id={`course-card-${course.id}`}
            >
              <div>
                {/* Course Image Header */}
                <div className="relative h-52 w-full overflow-hidden bg-[#F3F0E9]">
                  <img
                    src={course.image}
                    alt={course.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/20" />
                  
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="font-sans text-[10px] font-bold uppercase bg-black text-white px-2.5 py-1">
                      {course.duration}
                    </span>
                    {course.badge && (
                      <span className="font-sans text-[10px] font-bold uppercase bg-[#C5A35D] text-white px-2 py-0.5 shadow-sm">
                        {course.badge}
                      </span>
                    )}
                  </div>

                  <div className="absolute bottom-2 left-3 right-3">
                    <span className="font-sans text-[11px] uppercase tracking-wider text-white font-bold bg-black/60 px-2 py-0.5">
                      Level: {course.level}
                    </span>
                  </div>
                </div>

                {/* Course Body */}
                <div className="p-5 space-y-3">
                  <h3 className="font-['Playfair_Display',serif] text-xl font-bold text-[#1C1C1C] group-hover:text-[#C5A35D] transition-colors leading-snug">
                    {getCourseTitle(course)}
                  </h3>

                  <p className="font-sans text-xs text-[#6B665A] leading-relaxed">
                    {course.description}
                  </p>

                  <div className="pt-2 space-y-1.5 border-t border-[#E5E1D8]">
                    <p className="font-sans text-[10px] font-bold text-[#1C1C1C] uppercase tracking-widest">
                      Curriculum Highlights:
                    </p>
                    {course.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-1.5 font-sans text-xs text-[#4A463F]">
                        <span className="text-[#C5A35D]">•</span>
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Course Footer & Inquiry */}
              <div className="p-5 pt-0">
                <div className="mb-3 font-sans text-[11px] uppercase tracking-wider text-[#6B665A] font-semibold bg-[#F3F0E9] p-2 text-center border border-[#E5E1D8]">
                  {course.priceEstimate}
                </div>

                <button
                  onClick={() => onInquireCourse(getCourseTitle(course))}
                  id={`inquire-course-${course.id}`}
                  className="w-full py-3 px-4 bg-[#1C1C1C] hover:bg-black text-white font-sans font-bold text-xs uppercase tracking-[0.15em] flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                >
                  <span>{t.inquireBtn}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C5A35D]" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
