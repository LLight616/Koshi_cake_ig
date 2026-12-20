export type Category = 'All' | 'Cakes' | 'Pastries' | 'Breads' | 'Momo';

export type CafeBoardCategory = 'Momo' | 'Pizza & Noodles' | 'Coffee & Drinks' | 'Cakes & Pastries' | 'Breads & Snacks';

export interface ProductVariant {
  label: string;
  price: number;
}

export interface ProductItem {
  id: string;
  name: string;
  category: Exclude<Category, 'All'>;
  boardCategory: CafeBoardCategory;
  description: string;
  longDescription?: string;
  price: number;
  image?: string;
  imageAlt?: string;
  note?: string;
  ingredients?: string[];
  variants?: ProductVariant[];
  featuredInGallery?: boolean;
  isSpotlight?: boolean;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  variantLabel?: string;
  unitPrice: number;
  quantity: number;
  image?: string;
  category: string;
}

export interface CompletedOrder {
  orderId: string;
  customerName: string;
  phone: string;
  fulfillment: 'delivery' | 'pickup';
  address: string;
  paymentMethod: 'cod' | 'fonepay';
  notes: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  createdAt: string;
}
