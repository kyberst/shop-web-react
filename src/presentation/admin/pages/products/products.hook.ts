import { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { AdminProductResponseDto as AdminProduct } from '@/application/dtos/response/products/admin-product.response.dto';
import { usePermissions } from '@/presentation/shared/hooks/use-permissions.hook';
import { useError } from '@/presentation/shared/hooks/use-error.hook';
import { useDependencies } from '@/shared/context/dependencies.context';
import { useProductOperations } from './logic/use-product-operations.hook';

interface ProductsPageState {
  editingProduct: AdminProduct | null;
  isFormOpen: boolean;
  productToDelete: AdminProduct | null;
  productToToggle: AdminProduct | null;
  isLoading: boolean;
  totalItems: number;
  limit: number;
  currentPage: number;
}

export const useAdminProducts = () => {
  const { product } = useDependencies();
  const { getAdminProductsUseCase, productStore } = product;
  const { t } = useTranslation();
  
  const products = productStore.useProducts();
  const categories = productStore.useCategories();
  const { fetchAdminProducts } = productStore.useActions();
  const { isReadOnly } = usePermissions();
  const { handleError } = useError();
  const readOnly = isReadOnly();

  const [state, setState] = useState<ProductsPageState>({
    editingProduct: null,
    isFormOpen: false,
    productToDelete: null,
    productToToggle: null,
    isLoading: false,
    totalItems: 0,
    limit: 10,
    currentPage: 1,
  });

  const updateState = (updates: Partial<ProductsPageState>) => {
    setState(prev => ({ ...prev, ...updates }));
  };

  const fetchProducts = useCallback(async () => {
    updateState({ isLoading: true });
    try {
      const response = await fetchAdminProducts(getAdminProductsUseCase, { page: state.currentPage, limit: state.limit });
      updateState({ totalItems: response.total });
    } catch (err) {
      handleError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      updateState({ isLoading: false });
    }
  }, [state.currentPage, state.limit, getAdminProductsUseCase, fetchAdminProducts, handleError]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    updateState({ currentPage: 1 });
  }, [state.limit]);

  const { handleFormSave, handleConfirmToggle, handleConfirmDelete } = useProductOperations({
    readOnly, 
    setIsLoading: (loading) => updateState({ isLoading: loading }),
    setIsFormOpen: (open) => updateState({ isFormOpen: open }), 
    setEditingProduct: (product) => updateState({ editingProduct: product }), 
    setProductToToggle: (product) => updateState({ productToToggle: product }), 
    setProductToDelete: (product) => updateState({ productToDelete: product }),
    editingProduct: state.editingProduct, 
    productToToggle: state.productToToggle, 
    productToDelete: state.productToDelete, 
    fetchProducts, 
    handleError
  });

  const viewState = {
    products,
    totalItems: state.totalItems,
    limit: state.limit,
    currentPage: state.currentPage,
    totalPages: Math.ceil(state.totalItems / state.limit) || 1,
    categories,
    isReadOnly: readOnly,
    editingProduct: state.editingProduct,
    isFormOpen: state.isFormOpen,
    productToDelete: state.productToDelete,
    productToToggle: state.productToToggle,
    isLoading: state.isLoading,
  };

  const actions = {
    setPageSize: (limit: number) => updateState({ limit }),
    setCurrentPage: (currentPage: number) => updateState({ currentPage }),
    setIsFormOpen: (isFormOpen: boolean) => updateState({ isFormOpen }),
    setEditingProduct: (editingProduct: AdminProduct | null) => updateState({ editingProduct }),
    setProductToDelete: (productToDelete: AdminProduct | null) => updateState({ productToDelete }),
    setProductToToggle: (productToToggle: AdminProduct | null) => updateState({ productToToggle }),
    handleEditClick: (p: AdminProduct) => !readOnly && updateState({ editingProduct: p, isFormOpen: true }),
    handleAddClick: () => !readOnly && updateState({ editingProduct: null, isFormOpen: true }),
    handleFormSave,
    handleToggleActive: (p: AdminProduct) => !readOnly && updateState({ productToToggle: p }),
    handleConfirmToggle,
    handleConfirmDelete,
  };

  return { t, state: viewState, actions };
};
