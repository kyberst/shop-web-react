import { useState, useMemo, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { CategoryResponseDto as Category } from '@/application/dtos/response/categories/category.response.dto';
import { usePermissions } from '@/presentation/shared/hooks/use-permissions.hook';
import { useError } from '@/presentation/shared/hooks/use-error.hook';
import { useDependencies } from '@/shared/context/dependencies.context';
import { useCategoryOperations } from './logic/use-category-operations.hook';

export const useAdminCategories = () => {
  const { product } = useDependencies();
  const { 
    getAdminCategoriesUseCase: getCategoriesUseCase, 
    saveCategoryUseCase, 
    deleteCategoryUseCase, 
    useProductStore 
  } = product;
  const { t } = useTranslation();
  const categories = useProductStore(state => state.categories);
  const products = useProductStore(state => state.products);
  const setCategories = useProductStore(state => state.setCategories);
  const addCategory = useProductStore(state => state.addCategory);
  const updateCategory = useProductStore(state => state.updateCategory);
  const storeDeleteCategory = useProductStore(state => state.deleteCategory);
  const updateProduct = useProductStore(state => state.updateProduct);

  const { isReadOnly } = usePermissions();
  const { handleError } = useError();
  const readOnly = isReadOnly();

  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState<Category | null>(null);
  const [categoryToToggle, setCategoryToToggle] = useState<Category | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchCategories = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await getCategoriesUseCase.execute();
      setCategories(data);
    } catch (err) {
      handleError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      setIsLoading(false);
    }
  }, [getCategoriesUseCase, setCategories, handleError]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const productCounts = useMemo(() => {
    return products.reduce((acc: Record<string, number>, p) => {
      if (p.isActive !== false) {
        const cat = p.category || '';
        acc[cat] = (acc[cat] || 0) + 1;
      }
      return acc;
    }, {});
  }, [products]);

  const { handleFormSave, handleConfirmToggle, handleDeactivateConfirm } = useCategoryOperations({
    readOnly, setIsLoading,
    setIsFormOpen, setEditingCategory, setCategoryToToggle, setCategoryToDelete,
    editingCategory, categoryToToggle, categoryToDelete, fetchCategories, handleError
  });

  const state = {
    categories,
    productCounts,
    isReadOnly: readOnly,
    editingCategory,
    isFormOpen,
    categoryToDelete,
    categoryToToggle,
    isLoading,
  };

  const actions = {
    setIsFormOpen,
    setCategoryToDelete,
    setCategoryToToggle,
    handleEditClick: (c: Category) => !readOnly && (setEditingCategory(c), setIsFormOpen(true)),
    handleAddClick: () => !readOnly && (setEditingCategory(null), setIsFormOpen(true)),
    handleFormSave,
    handleToggleActive: (c: Category) => !readOnly && setCategoryToToggle(c),
    handleConfirmToggle,
    handleDeactivateConfirm,
  };

  return { t, state, actions };
};
