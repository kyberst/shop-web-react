import { CategoryResponseDto as Category } from '@/application/dtos/response/categories/category.response.dto';

export interface CategoryRowProps {
  category: Category;
  index: number;
  productCounts: Record<string, number>;
  isReadOnly: boolean;
  t: (key: string, options?: Record<string, string | number | boolean>) => string;
  onToggleActive: (category: Category) => void;
  onEditClick: (category: Category) => void;
  onDeleteClick: (category: Category) => void;
}
