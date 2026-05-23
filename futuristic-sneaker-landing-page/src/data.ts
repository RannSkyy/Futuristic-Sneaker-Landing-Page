import { Sneaker, Testimonial } from './types';

export const SNEAKERS: Sneaker[] = [
  {
    id: 'air-max-comfort',
    name: 'Air Max Plus Comfort',
    brand: 'ULTRA',
    price: 175,
    originalPrice: 220,
    rating: 4.9,
    primaryColor: '#22c55e', // green-500
    accentColor: '#f97316',  // orange-500
    image: '/src/assets/images/futuristic_sneaker_1779371953413.png',
    description: 'The ultimate pinnacle of futuristic athletic footwear. Powered by biological cyber-meshes, a reactive dual-chamber pressurized air system, and vibrant programmable custom-LED active tubing.',
    features: [
      'Smart adaptive pressure cushion sole',
      'Programmable RGB thermal polymer wire upper',
      'Instant lock magnetic lace tightening wire',
      'Self-sterilizing internal ventilation flow'
    ],
    sizes: [39, 40, 41, 42, 43, 44, 45],
    colors: [
      { name: 'Volt Green & Orange', hex: '#22c55e', filterClass: 'hue-rotate-0 saturate-100 animate-pulse' },
      { name: 'Glaze Cyber Cyan', hex: '#06b6d4', filterClass: 'hue-rotate-[120deg] saturate-120' },
      { name: 'Neon Laser Red', hex: '#ef4444', filterClass: 'hue-rotate-[240deg] saturate-150' },
      { name: 'Stardust Royal Purple', hex: '#a855f7', filterClass: 'hue-rotate-[280deg] saturate-150' }
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    author: 'Alex Smith',
    role: 'Cyber Athlete',
    text: 'These sneakers have completely transformed my stride. The programmable LED tubes look unbelievable in night runs, and the adaptive cushion air-soles make me feel like I am literally floating on neon light currents!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: '2',
    author: 'Maya Lin',
    role: 'Tech wear Enthusiast',
    text: 'Stunning industrial design! The scanning app was able to capture my exact stride pressure points and advise perfect lacing settings. A masterpiece of aesthetics and high technology.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: '3',
    author: 'Marcus Vance',
    role: 'Product Designer',
    text: 'The UI in the Sneaker app is exceptionally polished, matching the premium performance of the footwear. Having a functional customizer right in my hands is absolute magic.',
    rating: 4,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
  }
];
