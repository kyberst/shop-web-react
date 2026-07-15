import { AdminProductResponseDto as AdminProduct } from '@/application/dtos/response/products/admin-product.response.dto';
import { CategoryResponseDto as Category } from '@/application/dtos/response/categories/category.response.dto';

export interface ProductFormModalProps {
  isOpen: boolean;
  product?: AdminProduct | null;
  categories: Category[];
  onSave: (productData: Omit<AdminProduct, 'id'>) => Promise<void>;
  onCancel: () => void;
  isLoading?: boolean;
}
