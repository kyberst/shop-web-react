import { AdminProduct, Category } from '@/infrastructure/store/product.store';

export interface ProductFormModalProps {
  isOpen: boolean;
  product?: AdminProduct | null;
  categories: Category[];
  onSave: (productData: Omit<AdminProduct, 'id'>) => void;
  onCancel: () => void;
  isLoading?: boolean;
}
