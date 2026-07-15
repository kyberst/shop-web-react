import { ProductResponseDto as Product } from '@/application/dtos/response/products/product.response.dto';

export interface ProductDetailViewProps {
  t: (key: string, options?: Record<string, string | number | boolean>) => string;
  product: Product | null;
  quantity: number;
  setQuantity: (val: number) => void;
  incrementQuantity: () => void;
  decrementQuantity: () => void;
  handleAddToCart: () => void;
  handleBuyNow: () => void;
  navigate: (path: string) => void;
}
