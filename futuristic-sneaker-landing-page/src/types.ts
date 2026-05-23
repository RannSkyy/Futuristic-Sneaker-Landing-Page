export interface Sneaker {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  rating: number;
  primaryColor: string; // Tailwind color class or hex
  accentColor: string;   // Second color
  image: string;         // Img path
  description: string;
  features: string[];
  sizes: number[];
  colors: { name: string; hex: string; filterClass?: string }[];
}

export interface PreOrderInput {
  fullName: string;
  email: string;
  shoeId: string;
  shoeSize: number;
  customColor: string;
  deliveryMethod: 'standard' | 'express';
  notes?: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  text: string;
  rating: number;
  avatar: string;
}
