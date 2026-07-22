import { CartState } from '@/domain/entities/cart-state';

export interface UseCartStore {
  (): CartState;
  <U>(selector: (state: CartState) => U): U;
}
