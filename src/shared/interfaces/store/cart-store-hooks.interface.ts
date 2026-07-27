import { CartItem } from '@/domain/entities/cart-item.entity';
import { ProductResponseDto as Product } from '@/application/dtos/response/products/product.response.dto';

export interface CartActions {
  addItem(product: Product, quantity: number): void;
  removeItem(productId: string): void;
  updateQuantity(productId: string, quantity: number): void;
  clearCart(): void;
  setIsLoading(isLoading: boolean): void;
}

export interface CartStoreHooks {
  useItems(): CartItem[];
  useTotal(): number;
  useIsLoading(): boolean;
  useActions(): CartActions;
}
