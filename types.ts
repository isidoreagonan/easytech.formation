
export interface Course {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  price: number;
  currency: string;
  image: string;
  category: 'design' | 'video' | 'ai';
  duration: string;
  level: string;
  modules: number;
  certificates: string;
  tools_included: string;
  bonus: string;
  features: string[];
}

export interface Package {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  price: number;
  original_price: number;
  savings: number;
  currency: string;
  image: string;
  category: 'packages';
  includes: string[];
  duration: string;
  popular: boolean;
  badge: 'BEST VALUE' | 'MOST POPULAR';
}

export interface Testimonial {
  name: string;
  country: string;
  course: string;
  text: string;
  rating: number;
  revenue: string;
  avatar: string;
}

export type CourseOrPackage = Course | Package;
