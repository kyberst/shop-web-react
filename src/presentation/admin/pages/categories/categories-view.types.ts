import { CategoryResponseDto as Category } from '@/application/dtos/response/categories/category.response.dto';
import { TFunction } from 'i18next';

export interface AdminCategoriesViewProps {
  t: TFunction;
  state: {
    categories: Category[];
    productCounts: Record<string, number>;
    isReadOnly: boolean;
    editingCategory: Category | null;
    isFormOpen: boolean;
    categoryToDelete: Category | null;
    categoryToToggle: Category | null;
    isLoading: boolean;
  };
  actions: {
    setIsFormOpen: (open: boolean) => void;
    setCategoryToDelete: (category: Category | null) => void;
    setCategoryToToggle: (category: Category | null) => void;
    handleEditClick: (category: Category) => void;
    handleAddClick: () => void;
    handleFormSave: (name: string) => void;
    handleToggleActive: (category: Category) => void;
    handleConfirmToggle: () => void;
    handleDeactivateConfirm: () => void;
  };
}
