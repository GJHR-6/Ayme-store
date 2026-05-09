export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  emoji: string;
  image: string | null;
  available: boolean;
  stock: number;
}
