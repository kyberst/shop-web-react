import { AdminProductResponseDto as AdminProduct } from '@/application/dtos/response/products/admin-product.response.dto';

export interface ProductRowProps {
  product: AdminProduct;
  index: number;
  isReadOnly: boolean;
  t: (key: string, options?: Record<string, string | number | boolean>) => string;
  onToggleActive: (product: AdminProduct) => void;
  onEditClick: (product: AdminProduct) => void;
  onDeleteClick: (product: AdminProduct) => void;
}
