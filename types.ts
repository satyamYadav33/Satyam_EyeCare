
export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: 'Rimless' | 'Full-Rim' | 'Sunglasses' | 'Computer-Glasses';
  lensType: 'Single Vision' | 'Progressive' | 'Zero Power';
  description: string;
  image: string;
  gallery: string[];
  colors: string[];
  sizes: string[];
  rating: number;
  reviewsCount: number;
  isFeatured?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
  selectedColor: string;
  selectedSize: string;
}

export interface Appointment {
  id: string;
  name: string;
  phone: string;
  age: number;
  symptoms: string[];
  date: string;
  slot: string;
  doctor: string;
  status: 'pending' | 'confirmed' | 'cancelled';
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  image: string;
  category: string;
}
