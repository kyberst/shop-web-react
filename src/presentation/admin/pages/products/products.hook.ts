import { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { AdminProductResponseDto as AdminProduct } from '@/application/dtos/response/products/admin-product.response.dto';
import { usePermissions } from '@/presentation/shared/hooks/use-permissions.hook';
import { useError } from '@/presentation/shared/hooks/use-error.hook';
import { useDependencies } from '@/shared/context/dependencies.context';
import { useProductOperations } from './logic/use-product-operations.hook';

export const useAdminProducts = () => {
  const { product } = useDependencies();
  const { 
    getAdminProductsUseCase: getProductsUseCase, 
    saveProductUseCase, 
    deleteProductUseCase, 
    useProductStore 
  } = product;
  const { t } = useTranslation();
  const products = useProductStore(state => state.products);
  const categories = useProductStore(state => state.categories);
  const setProducts = useProductStore(state => state.setProducts);
  const addProduct = useProductStore(state => state.addProduct);
  const updateProduct = useProductStore(state => state.updateProduct);
  const storeDeleteProduct = useProductStore(state => state.deleteProduct);

  const { isReadOnly } = usePermissions();
  const { handleError } = useError();
  const readOnly = isReadOnly();

  const [editingProduct, setEditingProduct] = useState<AdminProduct | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<AdminProduct | null>(null);
  const [productToToggle, setProductToToggle] = useState<AdminProduct | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [totalItems, setTotalItems] = useState(0);
  const [limit, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const fetchProducts = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await getProductsUseCase.execute({ page: currentPage, limit });
      setProducts(response.items);
      setTotalItems(response.total);
    } catch (err) {
      handleError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      setIsLoading(false);
    }
  }, [currentPage, limit, getProductsUseCase, setProducts, handleError]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    setCurrentPage(1);
  }, [limit]);

  const { handleFormSave, handleConfirmToggle, handleConfirmDelete } = useProductOperations({
    readOnly, setIsLoading,
    setIsFormOpen, setEditingProduct, setProductToToggle, setProductToDelete,
    editingProduct, productToToggle, productToDelete, fetchProducts, handleError
  });

  const state = {
    products,
    totalItems,
    limit,
    currentPage,
    totalPages: Math.ceil(totalItems / limit),
    categories,
    isReadOnly: readOnly,
    editingProduct,
    isFormOpen,
    productToDelete,
    productToToggle,
    isLoading,
  };

  const actions = {
    setPageSize,
    setCurrentPage,
    setIsFormOpen,
    setEditingProduct,
    setProductToDelete,
    setProductToToggle,
    handleEditClick: (p: AdminProduct) => !readOnly && (setEditingProduct(p), setIsFormOpen(true)),
    handleAddClick: () => !readOnly && (setEditingProduct(null), setIsFormOpen(true)),
    handleFormSave,
    handleToggleActive: (p: AdminProduct) => !readOnly && setProductToToggle(p),
    handleConfirmToggle,
    handleConfirmDelete,
  };

  return { t, state, actions };
};
