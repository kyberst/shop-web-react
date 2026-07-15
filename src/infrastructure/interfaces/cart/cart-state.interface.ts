import { ProductResponseDto as Product } from '@/application/dtos/response/products/product.response.dto';
import { CartItem } from './cart-item.interface';

export interface CartState {
  items: CartItem[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotal: () => number;
}
