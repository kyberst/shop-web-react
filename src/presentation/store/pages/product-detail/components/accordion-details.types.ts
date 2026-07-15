import { ProductResponseDto as Product } from '@/application/dtos/response/products/product.response.dto';

export interface AccordionDetailsProps {
  isOpen: boolean;
  onToggle: () => void;
  t: (key: string, options?: Record<string, string | number | boolean>) => string;
  product: Product;
}
