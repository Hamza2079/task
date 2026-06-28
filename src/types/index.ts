export interface ColorOption {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  description: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  rating: number;
  reviewCount: number;
  colors: ColorOption[];
  sizes: string[];
  images: Record<string, string[]>;
  tags?: string[];
  inStock: boolean;
  isFeatured?: boolean;
  isNew?: boolean;
}

export interface CartItem {
  product: Product;
  color: string;
  size: string;
  quantity: number;
}
