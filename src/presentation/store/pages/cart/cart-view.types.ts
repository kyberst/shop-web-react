import { CartItem } from '@/domain/entities/cart-item.entity';

export interface CartViewProps {
  t: (key: string, options?: any) => string;
  items: CartItem[];
  removeItem: (id: string) => void;
  updateQuantity: (id: string, qty: number) => void;
  getTotal: () => number;
}
