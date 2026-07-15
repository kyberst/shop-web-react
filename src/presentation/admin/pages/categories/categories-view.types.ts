import { CategoryResponseDto as Category } from '@/application/dtos/response/categories/category.response.dto';

export interface AdminCategoriesViewProps {
  t: any;
  categories: Category[];
  productCounts: Record<string, number>;
  isReadOnly: boolean;
  editingCategory: Category | null;
  isFormOpen: boolean;
  setIsFormOpen: (open: boolean) => void;
  categoryToDelete: Category | null;
  setCategoryToDelete: (category: Category | null) => void;
  categoryToToggle: Category | null;
  setCategoryToToggle: (category: Category | null) => void;
  handleEditClick: (category: Category) => void;
  handleAddClick: () => void;
  handleFormSave: (name: string) => void;
  handleToggleActive: (category: Category) => void;
  handleConfirmToggle: () => void;
  handleDeactivateConfirm: () => void;
  isLoading: boolean;
}
