import { CategoryResponseDto as Category } from '@/application/dtos/response/categories/category.response.dto';

export interface CategoryFormModalProps {
  isOpen: boolean;
  onCancel: () => void;
  category: Category | null;
  onSave: (name: string) => void;
  isLoading?: boolean;
}
