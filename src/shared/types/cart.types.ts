import { Product } from '@/domain/entities/product.entity';

export interface CartItem extends Product {
  quantity: number;
}
