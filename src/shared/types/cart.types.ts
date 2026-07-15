import { ProductResponseDto as Product } from '@/application/dtos/response/products/product.response.dto';

export interface CartItem extends Product {
  quantity: number;
}
