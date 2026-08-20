import { ServiceItem, GalleryItem, CourseItem, Testimonial } from '../types';

export const SALON_INFO = {
  name: "ROYAL SALON & TRAINING INSTITUTE",
  tagline: "Unisex Salon & Beauty Training Institute",
  taglinePa: "ਯੂਨੀਸੈਕਸ ਸੈਲੂਨ ਅਤੇ ਬਿਊਟੀ ਟ੍ਰੇਨਿੰਗ ਇੰਸਟੀਚਿਊਟ",
  taglineHi: "यूनिसेक्स सैलून और ब्यूटी ट्रेनिंग इंस्टीट्यूट",
  address: "Main Market, Sahnewal, Ludhiana, Punjab - 141120",
  addressShort: "Main Market, Sahnewal, Punjab",
  phones: ["9872808515", "9878505551"],
  whatsapp: "919872808515",
  instagram: "royal_salonunisex",
  instagramUrl: "https://www.instagram.com/royal_salonunisex",
  instagramStats: {
    handle: "@royal_salonunisex",
    name: "royalsalonunisex sahnewal",
    posts: "556+",
    followers: "7,997+",
    following: "60",
    category: "Health/Beauty"
  },
  openingHours: "Mon - Sun: 9:00 AM - 8:30 PM",
  specialties: ["Dermaplaning", "Bridal Makeup", "Party Makeup", "Modern Haircuts", "Hair Styling", "Student Training"]
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Royal Punjabi Bridal Makeup & Styling',
    category: 'makeup',
    categoryLabel: { en: 'Bridal Makeup', pa: 'ਬ੍ਰਾਈਡਲ ਮੇਕਅੱਪ', hi: 'ब्राइडल मेकअप' },
    image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=900&q=80',
    description: 'High-definition Royal Bridal glam with traditional jewelry, radiant skin, and intricate hair styling.',
    badge: 'Signature Look',
    instagramTag: '#RoyalBridal'
  },
  {
    id: 'g2',
    title: 'Modern Low Skin Fade & Textured Crop',
    category: 'haircut',
    categoryLabel: { en: 'Gents Haircut', pa: 'ਜੈਂਟਸ ਹੇਅਰਕੱਟ', hi: 'जेंट्स हेयरकट' },
    image: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=900&q=80',
    description: 'Precision clipper fade with razor edge lining and groomed designer beard shaping.',
    badge: 'Trending Men',
    instagramTag: '#SahnewalFade'
  },
  {
    id: 'g3',
    title: 'Designer Caramel Balayage & Voluminous Waves',
    category: 'styling',
    categoryLabel: { en: 'Designer Hair Styling', pa: 'ਡਿਜ਼ਾਈਨਰ ਹੇਅਰ ਸਟਾਈਲਿੰਗ', hi: 'डिजाइनर हेयर स्टाइलिंग' },
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=80',
    description: 'Multi-tonal caramel blonde balayage with deep conditioning gloss and bouncy blowout curls.',
    badge: 'Designer Hair',
    instagramTag: '#BalayagePerfection'
  },
  {
    id: 'g4',
    title: 'Clinical Dermaplaning & Instant Glow Facial',
    category: 'skin',
    categoryLabel: { en: 'Dermaplaning & Skin', pa: 'ਡਰਮਾਪਲੇਨਿੰਗ ਸਕਿਨ', hi: 'डर्माप्लेनिंग स्किन' },
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80',
    description: 'Advanced non-invasive dermaplaning exfoliation removing dead skin cells & peach fuzz for glass-smooth skin.',
    badge: 'Specialty Skin',
    instagramTag: '#DermaplaningGlow'
  },
  {
    id: 'g5',
    title: 'Academy Live Practical Training Session',
    category: 'training',
    categoryLabel: { en: 'Student Training', pa: 'ਸਟੂਡੈਂਟ ਟਰੇਨਿੰਗ', hi: 'स्टूडेंट ट्रेनिंग' },
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80',
    description: 'Hands-on live model hair styling and bridal makeup training guided step-by-step by master artists.',
    badge: 'Institute Academy',
    instagramTag: '#RoyalInstitute'
  },
  {
    id: 'g6',
    title: 'Soft Glam Party Makeup with Winged Liner',
    category: 'makeup',
    categoryLabel: { en: 'Party Makeup', pa: 'ਪਾਰਟੀ ਮੇਕਅੱਪ', hi: 'पार्टी मेकअप' },
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80',
    description: 'Dewy evening party makeup with customized eye aesthetics, natural contouring, and long-wear formula.',
    badge: 'Party Glam',
    instagramTag: '#PartyGlow'
  },
  {
    id: 'g7',
    title: 'Classic Taper Fade & Royal Beard Grooming',
    category: 'haircut',
    categoryLabel: { en: 'Men Grooming', pa: 'ਮੈਨ ਗਰੂਮਿੰਗ', hi: 'मेन ग्रूमिंग' },
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=80',
    description: 'Premium hot towel beard spa with precision shaping, royal hair cutting, and refreshing scalp tonic.',
    badge: 'Gents Royal',
    instagramTag: '#RoyalGroom'
  },
  {
    id: 'g8',
    title: 'Bridal Hair Updo with Fresh Flowers & Accessories',
    category: 'styling',
    categoryLabel: { en: 'Bridal Hair Styling', pa: 'ਬ੍ਰਾਈਡਲ ਹੇਅਰ ਸਟਾਈਲ', hi: 'ब्राइडल हेयर स्टाइल' },
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80',
    description: 'Intricate braided bridal bun with floral ornamentation, hair extensions integration, and 24-hr hold.',
    badge: 'Bridal Special',
    instagramTag: '#BridalHairArt'
  },
  {
    id: 'g9',
    title: 'Hair Chemistry & Cutting Workshop at Institute',
    category: 'training',
    categoryLabel: { en: 'Salon Skills Course', pa: 'ਸੈਲੂਨ ਸਕਿੱਲਜ਼', hi: 'सैलून स्किल्स' },
    image: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=80',
    description: 'Aspiring salon professionals learning advanced scissor angles, sectioning methods, and chemical textures.',
    badge: 'Certified Course',
    instagramTag: '#FutureStylists'
  }
];

export const SERVICES_DATA: ServiceItem[] = [
  // Ladies Services
  {
    id: 's-l1',
    name: 'Royal Bridal HD & Airbrush Makeup',
    namePa: 'ਰਾਇਲ ਬ੍ਰਾਈਡਲ ਐਚਡੀ ਅਤੇ ਏਅਰਬ੍ਰੱਸ਼ ਮੇਕਅੱਪ',
    nameHi: 'रॉयल ब्राइडल एचडी और एयरब्रश मेकअप',
    category: 'ladies',
    subcategory: 'Makeup',
    price: '₹12,000+',
    duration: '180 mins',
    description: 'Complete wedding day transformation including HD base, luxury lash application, drape setting, and bridal hair art.',
    descriptionPa: 'ਲਗਜ਼ਰੀ ਮੇਕਅੱਪ, ਹੇਅਰ ਡੂ, ਚੁੰਨੀ ਸੈਟਿੰਗ ਅਤੇ ਜਿਊਲਰੀ ਫਿਕਸਿੰਗ ਸਮੇਤ ਪੂਰਾ ਸ਼ਾਹੀ ਬ੍ਰਾਈਡਲ ਪੈਕੇਜ।',
    descriptionHi: 'शाही ब्राइडल पैकेज जिसमें एचडी बेस, हेयर डू, ज्वेलरी सेटिंग और लॉन्ग-लास्टिंग फिनिश शामिल है।',
    image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80',
    popular: true,
    tag: 'Bridal Best Seller'
  },
  {
    id: 's-l2',
    name: 'Celebrity Party & Engagement Makeup',
    namePa: 'ਪਾਰਟੀ ਅਤੇ ਮੰਗਣੀ ਮੇਕਅੱਪ',
    nameHi: 'पार्टी और सगाई मेकअप',
    category: 'ladies',
    subcategory: 'Makeup',
    price: '₹2,500 - ₹5,000',
    duration: '90 mins',
    description: 'Glamorous, long-wearing party makeup tailored to your outfit and face shape, with false lashes and hair styling.',
    descriptionPa: 'ਤੁਹਾਡੇ ਆਊਟਫਿਟ ਅਨੁਸਾਰ ਸ਼ਾਨਦਾਰ ਪਾਰਟੀ ਮੇਕਅੱਪ ਅਤੇ ਹੇਅਰ ਸਟਾਈਲਿੰਗ।',
    descriptionHi: 'पार्टी और फंक्शन्स के लिए फ्लॉलेस मेकअप और ट्रेंडी हेयरस्टाइल।',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=600&q=80',
    popular: true,
    tag: 'Most Booked'
  },
  {
    id: 's-l3',
    name: 'Clinical Dermaplaning & Hydra Glow Facial',
    namePa: 'ਡਰਮਾਪਲੇਨਿੰਗ ਅਤੇ ਹਾਈਡ੍ਰਾ ਗਲੋ ਫੇਸ਼ੀਅਲ',
    nameHi: 'डर्माप्लेनिंग और हाइड्रा ग्लो फेशियल',
    category: 'ladies',
    subcategory: 'Facial & Skin',
    price: '₹1,800 - ₹3,500',
    duration: '60 mins',
    description: 'Specialty medical-grade dermaplaning blade treatment removing vellus hair & dull skin, followed by deep hydration mask.',
    descriptionPa: 'ਚਿਹਰੇ ਦੇ ਅਣਚਾਹੇ ਵਾਲਾਂ ਅਤੇ ਡੈੱਡ ਸਕਿਨ ਨੂੰ ਦੂਰ ਕਰਕੇ ਇੰਸਟੈਂਟ ਗਲਾਸ ਸਕਿਨ ਗਲੋ।',
    descriptionHi: 'डेड स्किन और फेशियल हेयर हटाकर बेदाग और चमकदार त्वचा पाएं।',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80',
    popular: true,
    tag: 'Signature Service'
  },
  {
    id: 's-l4',
    name: 'Designer Balayage, Ombre & Global Color',
    namePa: 'ਡਿਜ਼ਾਈਨਰ ਬਾਲਯਾਜ ਅਤੇ ਹੇਅਰ ਕਲਰ',
    nameHi: 'डिजाइनर बालायाज और हेयर कलर',
    category: 'ladies',
    subcategory: 'Hair Care & Color',
    price: '₹3,500+',
    duration: '150 mins',
    description: 'Custom blend fashion tones, root melt, highlight techniques, and ammonia-free hair nourishment.',
    descriptionPa: 'ਪ੍ਰੀਮੀਅਮ ਕੁਆਲਿਟੀ ਹੇਅਰ ਕਲਰਿੰਗ, ਹਾਈਲਾਈਟਸ ਅਤੇ ਡਿਜ਼ਾਈਨਰ ਸ਼ੇਡਜ਼।',
    descriptionHi: 'प्रीमियम क्वालिटी हेयर कलरिंग और ट्रेंडिंग हाईलाइट्स।',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=600&q=80',
    tag: 'Designer'
  },
  {
    id: 's-l5',
    name: 'Keratin / Botoplex & Nanoplastia Treatment',
    namePa: 'ਕੈਰਾਟਿਨ ਅਤੇ ਨੈਨੋਪਲਾਸਟੀਆ ਹੇਅਰ ਟ੍ਰੀਟਮੈਂਟ',
    nameHi: 'केराटिन और नैनोप्लास्टिया हेयर ट्रीटमेंट',
    category: 'ladies',
    subcategory: 'Hair Care & Color',
    price: '₹3,999+',
    duration: '180 mins',
    description: 'Deep fiber restoration turning frizzy, damaged strands into ultra-glossy, manageable, straight hair lasting months.',
    descriptionPa: 'ਖਰਾਬ ਅਤੇ ਫ੍ਰਿਜ਼ੀ ਵਾਲਾਂ ਨੂੰ ਸਿਲਕੀ, ਮੁਲਾਇਮ ਅਤੇ ਚਮਕਦਾਰ ਬਣਾਉਣ ਵਾਲੀ ਟ੍ਰੀਟਮੈਂਟ।',
    descriptionHi: 'रूखे और बेजान बालों को दें शीशे जैसी चमक और स्मूदनेस।',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80',
    popular: true
  },
  {
    id: 's-l6',
    name: 'Complete Ladies Grooming & Luxury Waxing',
    namePa: 'ਲੇਡੀਜ਼ ਗਰੂਮਿੰਗ ਅਤੇ ਲਗਜ਼ਰੀ ਵੈਕਸਿੰਗ',
    nameHi: 'लेडीज ग्रूमिंग और लक्जरी वैक्सिंग',
    category: 'ladies',
    subcategory: 'Grooming',
    price: '₹800 - ₹2,200',
    duration: '45 mins',
    description: 'Precision eyebrow threading, painless peel-off wax, manicure, pedicure, and hygiene care.',
    descriptionPa: 'ਆਈਬ੍ਰੋ ਥ੍ਰੈਡਿੰਗ, ਵੈਕਸਿੰਗ, ਮੈਨੀਕਿਓਰ ਅਤੇ ਪੈਡੀਕਿਓਰ ਦੀ ਸੁਵਿਧਾ।',
    descriptionHi: 'आइब्रो, वैक्सिंग, मैनीक्योर और पेडीक्योर की संपूर्ण देखभाल।',
    image: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=600&q=80'
  },

  // Gents Services
  {
    id: 's-g1',
    name: 'Modern Skin Fade & Textured Scissor Haircut',
    namePa: 'ਮਾਡਰਨ ਸਕਿਨ ਫੇਡ ਅਤੇ ਸੀਜ਼ਰ ਹੇਅਰ ਕਟਿੰਗ',
    nameHi: 'मॉडर्न स्किन फेड और सीजर हेयर कटिंग',
    category: 'gents',
    subcategory: 'Hair Cutting',
    price: '₹200 - ₹450',
    duration: '35 mins',
    description: 'Consultation-based modern fade, taper, pompadour, or crop haircut styled with premium matte clay.',
    descriptionPa: 'ਤੁਹਾਡੇ ਚਿਹਰੇ ਦੇ ਅਕਾਰ ਅਨੁਸਾਰ ਮਾਡਰਨ ਫੇਡ ਅਤੇ ਲੇਟੈਸਟ ਹੇਅਰਕੱਟ ਸਟਾਈਲ।',
    descriptionHi: 'लेटेस्ट ट्रेंडिंग हेयरकट, फेड और स्टाइलिंग।',
    image: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=600&q=80',
    popular: true,
    tag: 'Top Gents Pick'
  },
  {
    id: 's-g2',
    name: 'Royal Beard Sculpting & Razor Sharp Lining',
    namePa: 'ਰਾਇਲ ਬੀਅਰਡ ਸ਼ੇਪਿੰਗ ਅਤੇ ਰੇਜ਼ਰ ਲਾਈਨਿੰਗ',
    nameHi: 'रॉयल बियर्ड शेपिंग और रेजर लाइनिंग',
    category: 'gents',
    subcategory: 'Beard & Shave',
    price: '₹150 - ₹300',
    duration: '25 mins',
    description: 'Straight razor hot towel shave, beard fading, oil massage, and precision contour lines.',
    descriptionPa: 'ਦਾੜ੍ਹੀ ਦੀ ਪਰਫੈਕਟ ਸੈਟਿੰਗ, ਹੌਟ ਟਾਵਲ ਮਸਾਜ ਅਤੇ ਤੇਲ ਟ੍ਰੀਟਮੈਂਟ।',
    descriptionHi: 'परफेक्ट दाढ़ी शेपिंग, हॉट टॉवल मसाज और ग्रूमिंग।',
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=600&q=80',
    popular: true
  },
  {
    id: 's-g3',
    name: 'Gents D-Tan & O3+ Brightening Facial',
    namePa: 'ਜੈਂਟਸ ਡੀ-ਟੈਨ ਅਤੇ ਬ੍ਰਾਈਟਨਿੰਗ ਫੇਸ਼ੀਅਲ',
    nameHi: 'जेंट्स डी-टैन और ब्राइटनिंग फेशियल',
    category: 'gents',
    subcategory: 'Skin & Facial',
    price: '₹800 - ₹1,800',
    duration: '45 mins',
    description: 'Sun tan removal, deep pore scrub, blackhead extraction, and gold glow pack for tired skin.',
    descriptionPa: 'ਧੁੱਪ ਦੇ ਕਾਲੇਪਣ ਨੂੰ ਹਟਾ ਕੇ ਚਿਹਰੇ ਨੂੰ ਸਾਫ਼ ਅਤੇ ਚਮਕਦਾਰ ਬਣਾਉਣ ਵਾਲਾ ਫੇਸ਼ੀਅਲ।',
    descriptionHi: 'टैनिंग हटाकर चेहरे को फ्रेश और चमकदार लुक दें।',
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 's-g4',
    name: 'Royal Groom Makeover & Pre-Wedding Package',
    namePa: 'ਰਾਇਲ ਲਾੜਾ (ਗਰੂਮ) ਮੇਕਓਵਰ ਪੈਕੇਜ',
    nameHi: 'रॉयल ग्रूम मेकओवर और प्री-वेडिंग पैकेज',
    category: 'gents',
    subcategory: 'Packages',
    price: '₹3,500 - ₹8,000',
    duration: '180 mins',
    description: 'Complete pre-wedding grooming: Hair styling, beard spa, D-Tan cleanup, manicure, pedicure, and wedding day touchup.',
    descriptionPa: 'ਵਿਆਹ ਲਈ ਪੂਰਾ ਗਰੂਮ ਪੈਕੇਜ: ਹੇਅਰਕੱਟ, ਬੀਅਰਡ ਸਪਾ, ਫੇਸ਼ੀਅਲ ਅਤੇ ਗਰੂਮਿੰਗ।',
    descriptionHi: 'शादी के लिए कम्पलीट ग्रूम पैकेज - हेयरस्टाइल, फेशियल और ग्रूमिंग।',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
    popular: true,
    tag: 'Groom Special'
  },
  {
    id: 's-g5',
    name: 'Gents Hair Spa, Dandruff & Scalp Detox',
    namePa: 'ਹੇਅਰ ਸਪਾ ਅਤੇ ਡੈਂਡਰਫ ਟ੍ਰੀਟਮੈਂਟ',
    nameHi: 'हेयर स्पा और डैंड्रफ ट्रीटमेंट',
    category: 'gents',
    subcategory: 'Hair Care',
    price: '₹600 - ₹1,200',
    duration: '45 mins',
    description: 'Revitalizing scalp steam, deep herbal conditioning, anti-dandruff serum, and stress-relieving head massage.',
    descriptionPa: 'ਸਿਰਦਰਦ ਅਤੇ ਡੈਂਡਰਫ ਤੋਂ ਰਾਹਤ ਲਈ ਆਯੁਰਵੈਦਿਕ ਤੇਲ ਮਸਾਜ ਅਤੇ ਸਪਾ।',
    descriptionHi: 'बालों को मजबूती और स्कैल्प को ठंडक देने वाला रिलैक्सिंग स्पा।',
    image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=600&q=80'
  }
];

export const COURSES_DATA: CourseItem[] = [
  {
    id: 'c1',
    title: 'Master Professional Cosmetology & Salon Diploma',
    titlePa: 'ਮਾਸਟਰ ਪ੍ਰੋਫੈਸ਼ਨਲ ਕਾਸਮੈਟੋਲੋਜੀ ਅਤੇ ਸੈਲੂਨ ਡਿਪਲੋਮਾ',
    titleHi: 'मास्टर प्रोफेशनल कॉस्मेटोलॉजी और सैलून डिप्लोमा',
    duration: '6 Months (Full Course)',
    level: 'Basic to Advance Master Level',
    description: 'Comprehensive salon education covering all aspects: Advanced Hair Styling, Bridal & Airbrush Makeup, Skin Therapies (Dermaplaning, Chemical Peels), and Salon Business Management.',
    highlights: [
      '100% Practical Training on Live Models',
      'Bridal, Party & Editorial Makeup Masterclass',
      'Advanced Chemical Hair Treatments (Keratin, Botoplex, Color)',
      'Dermaplaning & Aesthetic Skin Techniques',
      'Authorized Certification & Job Placement Guidance'
    ],
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=600&q=80',
    badge: 'Most Comprehensive',
    priceEstimate: 'Easy Monthly Installments Available'
  },
  {
    id: 'c2',
    title: 'Certified Royal Bridal & Party Makeup Artistry',
    titlePa: 'ਸਰਟੀਫਾਈਡ ਬ੍ਰਾਈਡਲ ਅਤੇ ਪਾਰਟੀ ਮੇਕਅੱਪ ਕੋਰਸ',
    titleHi: 'सर्टिफाइड ब्राइडल और पार्टी मेकअप कोर्स',
    duration: '2 Months (Fast-Track)',
    level: 'Intermediate to Pro',
    description: 'Specialized intensive course designed for aspiring makeup artists in Punjab. Master HD makeup, eye artistry, color theory, and bridal dupatta draping.',
    highlights: [
      'Skin Prep & Color Correction Anatomy',
      'Waterproof HD Bridal & Airbrush Techniques',
      'Eye Makeup: Cut-Crease, Smokey, Halo, Arabic Glam',
      'Bridal Hair Updos & Jewelry Setting',
      'Portfolio Building & Professional Photoshoot'
    ],
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=600&q=80',
    badge: 'High Demand',
    priceEstimate: 'Special Batch Discounts'
  },
  {
    id: 'c3',
    title: 'Modern Haircutting, Barbering & Styling Masterclass',
    titlePa: 'ਮਾਡਰਨ ਹੇਅਰਕਟਿੰਗ ਅਤੇ ਬਾਰਬਰਿੰਗ ਕੋਰਸ',
    titleHi: 'मॉडर्न हेयरकटिंग और बार्बरिंग मास्टरक्लास',
    duration: '3 Months',
    level: 'Unisex (Gents & Ladies Hair)',
    description: 'Master precision scissor work, clippers, skin fades, beard shaping, balayage, rebonding, and nanoplastia procedures.',
    highlights: [
      'Scissor Over Comb & Clipper Fade Geometry',
      'Hair Texture & Chemical Science',
      'Balayage, Highlights & Global Hair Coloring',
      'Blowdry Styles, Tongs, Waves & Updos',
      'Live Client Salon Floor Training in Sahnewal'
    ],
    image: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=600&q=80',
    badge: 'Hands-on Barbering',
    priceEstimate: 'Flexible Morning / Evening Batches'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 't1',
    name: 'Simranjeet Kaur',
    role: 'Bride from Sahnewal',
    location: 'Sahnewal, Punjab',
    rating: 5,
    comment: 'ਮੇਰੇ ਵਿਆਹ ਦਾ ਬ੍ਰਾਈਡਲ ਮੇਕਅੱਪ ਬਹੁਤ ਹੀ ਖੂਬਸੂਰਤ ਕੀਤਾ ਸੀ। ਹਰ ਕਿਸੇ ਨੇ ਤਾਰੀਫ਼ ਕੀਤੀ! Makeup lasted from morning till night without any creasing. Royal Salon is the best in Sahnewal!',
    service: 'Royal Bridal HD Makeup',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 't2',
    name: 'Gurpreet Singh',
    role: 'Regular Client',
    location: 'Main Market, Sahnewal',
    rating: 5,
    comment: 'The best fade haircut and beard grooming in Sahnewal! Modern equipment, very clean ambience, and highly skilled staff. Definitely recommend to everyone.',
    service: 'Skin Fade & Royal Beard Spa',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 't3',
    name: 'Harmanpreet Kaur',
    role: 'Academy Graduate (Now Salon Owner)',
    location: 'Ludhiana District',
    rating: 5,
    comment: 'ਮੈਂ ਇੱਥੋਂ 6 ਮਹੀਨੇ ਦਾ ਸੈਲੂਨ ਡਿਪਲੋਮਾ ਕੀਤਾ ਸੀ। The practical hands-on training gave me the confidence to open my own studio. Sir and Ma\'am teach every step with utmost patience!',
    service: 'Professional Cosmetology Diploma',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80'
  }
];

export const WHY_CHOOSE_US = [
  {
    title: 'Unisex Salon Services',
    titlePa: 'ਯੂਨੀਸੈਕਸ ਸੈਲੂਨ ਸੇਵਾਵਾਂ',
    titleHi: 'यूनिसेक्स सैलून सेवाएं',
    desc: 'Dedicated specialized sections and expert artists for both Ladies & Gents.',
    icon: 'Sparkles'
  },
  {
    title: 'Certified Training Academy',
    titlePa: 'ਸਰਟੀਫਾਈਡ ਟ੍ਰੇਨਿੰਗ ਅਕੈਡਮੀ',
    titleHi: 'सर्टिफाइड ट्रेनिंग अकादमी',
    desc: '100% practical live-model training for professional beauty & hair careers.',
    icon: 'GraduationCap'
  },
  {
    title: 'Main Market Sahnewal Location',
    titlePa: 'ਮੇਨ ਮਾਰਕੀਟ ਸਾਹਨੇਵਾਲ ਲੋਕੇਸ਼ਨ',
    titleHi: 'मेन मार्केट साहनेवाल लोकेशन',
    desc: 'Prime, easily accessible spot in the heart of Sahnewal with convenient parking.',
    icon: 'MapPin'
  },
  {
    title: 'Specialty Dermaplaning & Hair Art',
    titlePa: 'ਡਰਮਾਪਲੇਨਿੰਗ ਅਤੇ ਹੇਅਰ ਸਪੈਸ਼ਲਿਸਟ',
    titleHi: 'डर्माप्लेनिंग और हेयर स्पेशलिस्ट',
    desc: 'Advanced skincare & trendsetting balayage styling you see on Instagram.',
    icon: 'Crown'
  }
];
