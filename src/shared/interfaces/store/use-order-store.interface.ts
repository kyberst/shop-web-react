import { OrderState } from '@/domain/entities/order-state';

export interface UseOrderStore {
  (): OrderState;
  <U>(selector: (state: OrderState) => U): U;
}
