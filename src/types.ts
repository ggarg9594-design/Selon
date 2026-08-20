export type Language = 'en' | 'pa' | 'hi';

export interface ServiceItem {
  id: string;
  name: string;
  namePa: string;
  nameHi: string;
  category: 'ladies' | 'gents' | 'unisex';
  subcategory: string;
  price: string;
  duration: string;
  description: string;
  descriptionPa: string;
  descriptionHi: string;
  image: string;
  popular?: boolean;
  tag?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'all' | 'haircut' | 'styling' | 'makeup' | 'skin' | 'training';
  categoryLabel: { en: string; pa: string; hi: string };
  image: string;
  description: string;
  badge?: string;
  instagramTag?: string;
}

export interface CourseItem {
  id: string;
  title: string;
  titlePa: string;
  titleHi: string;
  duration: string;
  level: string;
  description: string;
  highlights: string[];
  image: string;
  badge?: string;
  priceEstimate?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  comment: string;
  service: string;
  avatar: string;
}
