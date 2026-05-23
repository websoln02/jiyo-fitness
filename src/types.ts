export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string; // Used to dynamic render Lucide icons
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  features: string[];
  isPopular: boolean;
  accentColor: string;
}

export interface Transformation {
  id: string;
  name: string;
  type: 'Weight Loss' | 'Strength' | 'Confidence';
  beforeText: string;
  afterText: string;
  stat: string;
  duration: string;
  story: string;
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  stars: number;
  text: string;
  date: string;
}

export type GalleryCategory =
  | 'Gym Interior'
  | 'Workout Sessions'
  | 'Group Classes'
  | 'Zumba'
  | 'Training Area'
  | 'Member Transformations';

export interface GalleryItem {
  id: string;
  category: GalleryCategory;
  title: string;
  imageUrl: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
