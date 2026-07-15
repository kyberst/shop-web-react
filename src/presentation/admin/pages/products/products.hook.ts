import { ValidatorService } from '@/shared/validation/validator.service';
import { productSchema } from '@/application/validation/schemas/product.schema';
import { ProductResponseDto as ProductDto } from '@/application/dtos/response/products/product.response.dto';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { AdminProductResponseDto as AdminProduct } from '@/application/dtos/response/products/admin-product.response.dto';
import { usePermissions } from '@/presentation/shared/hooks/use-permissions.hook';
import { useError } from '@/presentation/shared/hooks/use-error.hook';
import { useDependencies } from '@/shared/context/dependencies.context';

export const useAdminProducts = () => {
  const { getAdminProductsUseCase: getProductsUseCase, saveProductUseCase, deleteProductUseCase, useProductStore } = useDependencies();
  const { t } = useTranslation();
  const { products, categories, setProducts, addProduct, updateProduct, deleteProduct: storeDeleteProduct } = useProductStore();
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

  const fetchProducts = async () => {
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
  };

  useEffect(() => {
    fetchProducts();
  }, [currentPage, limit, setProducts, handleError]);

  useEffect(() => {
    setCurrentPage(1);
  }, [limit]);

  const handleFormSave = async (productData: Omit<AdminProduct, 'id'>) => {
    if (readOnly) return;
    setIsLoading(true);
    try {
      const payload = { ...productData, id: editingProduct?.id };
      ValidatorService.validate<ProductDto>(productSchema, payload as any);
      const savedProduct = await saveProductUseCase.execute(payload);

      if (editingProduct) {
        updateProduct(editingProduct.id, savedProduct);
      } else {
        addProduct(savedProduct);
      }
      setIsFormOpen(false);
      setEditingProduct(null);
      fetchProducts();
    } catch (err) {
      if (err instanceof Error && (err as any).code === 'VALIDATION_ERROR') throw err;
      handleError(err instanceof Error ? err : new Error(String(err)), 'ProductAdmin');
    } finally {
      setIsLoading(false);
    }
  };

  const handleConfirmToggle = async () => {
    if (!productToToggle) return;
    setIsLoading(true);
    try {
      const nextActive = !productToToggle.isActive;
      await saveProductUseCase.execute({ id: productToToggle.id, isActive: nextActive });
      updateProduct(productToToggle.id, { isActive: nextActive });
      setProductToToggle(null);
      fetchProducts();
    } catch (err) {
      handleError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      setIsLoading(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!productToDelete) return;
    setIsLoading(true);
    try {
      await deleteProductUseCase.execute(productToDelete.id);
      storeDeleteProduct(productToDelete.id);
      setProductToDelete(null);
      fetchProducts();
    } catch (err) {
      handleError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      setIsLoading(false);
    }
  };

  return {
    t,
    products,
    totalItems,
    limit,
    setPageSize,
    currentPage,
    setCurrentPage,
    totalPages: Math.ceil(totalItems / limit),
    categories,
    isReadOnly: readOnly,
    editingProduct,
    isFormOpen,
    setIsFormOpen,
    productToDelete,
    setProductToDelete,
    productToToggle,
    setProductToToggle,
    handleEditClick: (p: AdminProduct) => {
      if (!readOnly) {
        setEditingProduct(p);
        setIsFormOpen(true);
      }
    },
    handleAddClick: () => {
      if (!readOnly) {
        setEditingProduct(null);
        setIsFormOpen(true);
      }
    },
    handleFormSave,
    handleToggleActive: (p: AdminProduct) => !readOnly && setProductToToggle(p),
    handleConfirmToggle,
    handleConfirmDelete,
    isLoading,
  };
};
