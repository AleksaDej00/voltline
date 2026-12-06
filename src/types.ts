export interface Product {
  id: number;
  name: string;
  price: number;
  rating: number;
  category: string;
  description: string;
  emoji: string; // swap for an image URL when you have real photos
  color: string;
}
export interface CartItem { product: Product; quantity: number }
