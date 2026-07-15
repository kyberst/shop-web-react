import { ValidatorService } from '@/shared/validation/validator.service';
import { categorySchema } from '@/application/validation/schemas/category.schema';
import { CreateCategoryRequestDto } from '@/application/dtos/request/categories/create-category.request.dto';
import { useState, useMemo, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { CategoryResponseDto as Category } from '@/application/dtos/response/categories/category.response.dto';
import { usePermissions } from '@/presentation/shared/hooks/use-permissions.hook';
import { useError } from '@/presentation/shared/hooks/use-error.hook';
import { useDependencies } from '@/shared/context/dependencies.context';

export const useAdminCategories = () => {
  const { getAdminCategoriesUseCase: getCategoriesUseCase, saveCategoryUseCase, deleteCategoryUseCase, useProductStore } = useDependencies();
  const { t } = useTranslation();
  const { categories, products, setCategories, addCategory, updateCategory, deleteCategory: storeDeleteCategory, updateProduct } = useProductStore();
  const { isReadOnly } = usePermissions();
  const { handleError } = useError();
  const readOnly = isReadOnly();

  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState<Category | null>(null);
  const [categoryToToggle, setCategoryToToggle] = useState<Category | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      setIsLoading(true);
      try {
        const data = await getCategoriesUseCase.execute();
        setCategories(data);
      } catch (err) {
        handleError(err instanceof Error ? err : new Error(String(err)));
      } finally {
        setIsLoading(false);
      }
    };
    fetchCategories();
  }, [setCategories, handleError]);

  const productCounts = useMemo(() => {
    return products.reduce((acc: Record<string, number>, p: any) => {
      if (p.isActive !== false) {
        const cat = p.category || '';
        acc[cat] = (acc[cat] || 0) + 1;
      }
      return acc;
    }, {});
  }, [products]);

  const handleEditClick = (category: Category) => {
    if (readOnly) return;
    setEditingCategory(category);
    setIsFormOpen(true);
  };

  const handleAddClick = () => {
    if (readOnly) return;
    setEditingCategory(null);
    setIsFormOpen(true);
  };

  const handleFormSave = async (name: string) => {
    if (readOnly) return;
    const isDuplicate = categories.some((c: any) => 
      c.id !== editingCategory?.id && c.name.trim().toLowerCase() === name.trim().toLowerCase()
    );
    if (isDuplicate) {
      handleError(new Error(t('admin.categories.errors.duplicateName')), 'CategoryAdmin');
      return;
    }

    setIsLoading(true);
    try {
      if (!editingCategory?.id) {
        ValidatorService.validate<CreateCategoryRequestDto>(categorySchema, { name });
      }
      const savedCategory = await saveCategoryUseCase.execute({ id: editingCategory?.id, name });

      if (editingCategory) {
        updateCategory(editingCategory.id, name);
        products.forEach((p: any) => {
          if (p.category === editingCategory.name) updateProduct(p.id, { category: name });
        });
      } else {
        addCategory(savedCategory);
      }
      setIsFormOpen(false);
      setEditingCategory(null);
    } catch (err) {
      handleError(err instanceof Error ? err : new Error(String(err)), 'CategoryAdmin');
    } finally {
      setIsLoading(false);
    }
  };

  const handleConfirmToggle = async () => {
    if (categoryToToggle) {
      setIsLoading(true);
      try {
        const nextActive = !categoryToToggle.isActive;
        await saveCategoryUseCase.execute({ id: categoryToToggle.id, isActive: nextActive });
        useProductStore.setState((state: any) => ({
          categories: state.categories.map((c: any) => c.id === categoryToToggle.id ? { ...c, isActive: nextActive } : c)
        }));
        setCategoryToToggle(null);
      } catch (err) {
        handleError(err instanceof Error ? err : new Error(String(err)));
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleDeactivateConfirm = async () => {
    if (readOnly || !categoryToDelete) return;
    setIsLoading(true);
    try {
      await deleteCategoryUseCase.execute(categoryToDelete.id);
      storeDeleteCategory(categoryToDelete.id);
      setCategoryToDelete(null);
    } catch (err) {
      handleError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      setIsLoading(false);
    }
  };

  return {
    t,
    categories,
    productCounts,
    isReadOnly: readOnly,
    editingCategory,
    isFormOpen,
    setIsFormOpen,
    categoryToDelete,
    setCategoryToDelete,
    categoryToToggle,
    setCategoryToToggle,
    handleEditClick,
    handleAddClick,
    handleFormSave,
    handleToggleActive: (c: Category) => !readOnly && setCategoryToToggle(c),
    handleConfirmToggle,
    handleDeactivateConfirm,
    isLoading,
  };
};
