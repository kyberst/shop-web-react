import { AdminProductResponseDto as AdminProduct } from '@/application/dtos/response/products/admin-product.response.dto';
import { CategoryResponseDto as Category } from '@/application/dtos/response/categories/category.response.dto';
import { TFunction } from 'i18next';

export interface AdminProductsViewProps {
  t: TFunction;
  state: {
    products: AdminProduct[];
    totalItems: number;
    limit: number;
    currentPage: number;
    totalPages: number;
    categories: Category[];
    isReadOnly: boolean;
    editingProduct: AdminProduct | null;
    isFormOpen: boolean;
    productToDelete: AdminProduct | null;
    productToToggle: AdminProduct | null;
    isLoading: boolean;
  };
  actions: {
    setPageSize: (val: number) => void;
    setCurrentPage: (val: number) => void;
    setIsFormOpen: (open: boolean) => void;
    setEditingProduct: (product: AdminProduct | null) => void;
    setProductToDelete: (product: AdminProduct | null) => void;
    setProductToToggle: (product: AdminProduct | null) => void;
    handleEditClick: (product: AdminProduct) => void;
    handleAddClick: () => void;
    handleFormSave: (data: Partial<AdminProduct>) => Promise<void>;
    handleToggleActive: (product: AdminProduct) => void;
    handleConfirmToggle: () => void;
    handleConfirmDelete: () => void;
  };
}
