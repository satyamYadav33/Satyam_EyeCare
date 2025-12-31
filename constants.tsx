
import { Product, BlogPost } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Neo-Classic Slim Rimless',
    price: 999,
    originalPrice: 2499,
    category: 'Rimless',
    lensType: 'Single Vision',
    description: 'Ultra-lightweight aerospace titanium frames designed for all-day comfort. Perfect for minimalist professionals.',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=400',
    gallery: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&q=80&w=600'
    ],
    colors: ['Silver', 'Gunmetal', 'Gold'],
    sizes: ['48mm', '50mm', '52mm'],
    rating: 4.8,
    reviewsCount: 124,
    isFeatured: true,
  },
  {
    id: '2',
    name: 'Urban Elite Matte Black',
    price: 1299,
    originalPrice: 2999,
    category: 'Full-Rim',
    lensType: 'Single Vision',
    description: 'Durable acetate frames with a sophisticated matte finish. Ideal for urban dwellers who value both style and resilience.',
    image: 'https://images.unsplash.com/photo-1511499767350-a1590fdb2863?auto=format&fit=crop&q=80&w=400',
    gallery: [
      'https://images.unsplash.com/photo-1511499767350-a1590fdb2863?auto=format&fit=crop&q=80&w=600'
    ],
    colors: ['Black', 'Navy', 'Dark Grey'],
    sizes: ['52mm', '54mm', '56mm'],
    rating: 4.9,
    reviewsCount: 89,
    isFeatured: true,
  },
  {
    id: '3',
    name: 'BlueGuard Pro Shield',
    price: 1499,
    originalPrice: 3499,
    category: 'Computer-Glasses',
    lensType: 'Zero Power',
    description: 'State-of-the-art blue light blocking technology. Reduces digital eye strain for heavy screen users.',
    image: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&q=80&w=400',
    gallery: [
      'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&q=80&w=600'
    ],
    colors: ['Tortoise', 'Transparent', 'Black'],
    sizes: ['50mm', '52mm'],
    rating: 4.7,
    reviewsCount: 210,
    isFeatured: true,
  },
  {
    id: '4',
    name: 'Aviator Sun Series',
    price: 1899,
    originalPrice: 4999,
    category: 'Sunglasses',
    lensType: 'Zero Power',
    description: 'Premium polarized lenses with full UV protection. Timeless design that never goes out of style.',
    image: 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&q=80&w=400',
    gallery: [
      'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&q=80&w=600'
    ],
    colors: ['Gold/Green', 'Silver/Black'],
    sizes: ['54mm', '56mm', '58mm'],
    rating: 4.9,
    reviewsCount: 56,
    isFeatured: true,
  },
  {
    id: '5',
    name: 'Modern Cat-Eye Ruby',
    price: 1199,
    originalPrice: 2799,
    category: 'Full-Rim',
    lensType: 'Single Vision',
    description: 'Elegant cat-eye frames that accentuate facial features. Lightweight and stylish.',
    image: 'https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&q=80&w=400',
    gallery: [],
    colors: ['Ruby', 'Black', 'Emerald'],
    sizes: ['48mm', '50mm'],
    rating: 4.6,
    reviewsCount: 42,
  },
  {
    id: '6',
    name: 'Titanium Flex Rectangle',
    price: 1599,
    originalPrice: 3899,
    category: 'Full-Rim',
    lensType: 'Progressive',
    description: 'Highly flexible titanium alloy frames that return to shape even after bending.',
    image: 'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?auto=format&fit=crop&q=80&w=400',
    gallery: [],
    colors: ['Blue', 'Black', 'Grey'],
    sizes: ['50mm', '52mm', '54mm'],
    rating: 4.8,
    reviewsCount: 78,
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: '5 Signs You Need New Glasses',
    excerpt: 'Is your vision blurry at the end of the day? Discover the subtle signs that your prescription has changed.',
    content: 'Long form content about myopia, headaches, and eye strain...',
    author: 'Dr. Satyam',
    date: 'Oct 24, 2023',
    image: 'https://images.unsplash.com/photo-1516714435131-44d6b64dc6a2?auto=format&fit=crop&q=80&w=400',
    category: 'Eye Health'
  },
  {
    id: '2',
    title: 'The Truth About Blue Light',
    excerpt: 'Does blue light really damage your eyes? Learn the science behind computer glasses and digital eye strain.',
    content: 'Long form content about digital blue light and sleep cycles...',
    author: 'Dr. Satyam',
    date: 'Nov 05, 2023',
    image: 'https://images.unsplash.com/photo-1544652478-6653e09f18a2?auto=format&fit=crop&q=80&w=400',
    category: 'Science'
  },
  {
    id: '3',
    title: 'Choosing Frames for Your Face Shape',
    excerpt: 'Round, square, or heart-shaped? Find the perfect frames that complement your unique facial structure.',
    content: 'A guide to matching frames with jawlines and foreheads...',
    author: 'Priya Verma',
    date: 'Nov 12, 2023',
    image: 'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?auto=format&fit=crop&q=80&w=400',
    category: 'Fashion'
  }
];

export const DOCTORS = [
  { name: 'Dr. Satyam Sharma', specialty: 'Myopia Specialist', bio: 'Founder & Senior Optometrist with 10+ years experience.' },
  { name: 'Dr. Rahul Singhania', specialty: 'Pediatric Optometry', bio: 'Expert in children eye care and vision therapy.' },
  { name: 'Dr. Mehak Kaur', specialty: 'Refractive Specialist', bio: 'Specialist in complex lens fittings and dry eye management.' }
];

export const TIME_SLOTS = [
  '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
  '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM',
  '06:00 PM', '06:30 PM', '07:00 PM', '07:30 PM'
];
