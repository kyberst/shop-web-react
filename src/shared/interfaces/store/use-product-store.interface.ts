import { ProductState } from '@/domain/entities/product-state';

export interface UseProductStore {
  (): ProductState;
  <U>(selector: (state: ProductState) => U): U;
}
