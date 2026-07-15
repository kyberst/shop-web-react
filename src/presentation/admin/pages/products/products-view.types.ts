import { AdminProductResponseDto as AdminProduct } from '@/application/dtos/response/products/admin-product.response.dto';
import { CategoryResponseDto as Category } from '@/application/dtos/response/categories/category.response.dto';

export interface AdminProductsViewProps {
  t: any;
  products: AdminProduct[];
  totalItems: number;
  limit: number;
  setPageSize: (val: number) => void;
  currentPage: number;
  setCurrentPage: (val: number) => void;
  totalPages: number;
  categories: Category[];
  isReadOnly: boolean;
  editingProduct: AdminProduct | null;
  isFormOpen: boolean;
  setIsFormOpen: (open: boolean) => void;
  productToDelete: AdminProduct | null;
  setProductToDelete: (product: AdminProduct | null) => void;
  productToToggle: AdminProduct | null;
  setProductToToggle: (product: AdminProduct | null) => void;
  handleEditClick: (product: AdminProduct) => void;
  handleAddClick: () => void;
  handleFormSave: (data: any) => Promise<void>;
  handleToggleActive: (product: AdminProduct) => void;
  handleConfirmToggle: () => void;
  handleConfirmDelete: () => void;
  isLoading: boolean;
}
