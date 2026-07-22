import { CategoryResponseDto as Category } from '@/application/dtos/response/categories/category.response.dto';
import { ValidatorService } from '@/shared/validation/validator.service';
import { createCategorySchema } from '@/application/validation/schemas/create-category.schema';
import { updateCategorySchema } from '@/application/validation/schemas/update-category.schema';
import { CreateCategoryRequestDto } from '@/application/dtos/request/categories/create-category.request.dto';
import { UpdateCategoryRequestDto } from '@/application/dtos/request/categories/update-category.request.dto';
import { useDependencies } from '@/shared/context/dependencies.context';

interface CategoryOperationsProps {
  readOnly: boolean;
  setIsLoading: (loading: boolean) => void;
  setIsFormOpen: (open: boolean) => void;
  setEditingCategory: (category: Category | null) => void;
  setCategoryToToggle: (category: Category | null) => void;
  setCategoryToDelete: (category: Category | null) => void;
  editingCategory: Category | null;
  categoryToToggle: Category | null;
  categoryToDelete: Category | null;
  fetchCategories: () => void;
  handleError: (err: Error, context?: string) => void;
}

export const useCategoryOperations = (props: CategoryOperationsProps) => {
  const { product: { saveCategoryUseCase, deleteCategoryUseCase } } = useDependencies();
  const {
    readOnly, setIsLoading,
    setIsFormOpen, setEditingCategory, setCategoryToToggle, setCategoryToDelete,
    editingCategory, categoryToToggle, categoryToDelete, fetchCategories, handleError
  } = props;

  const handleFormSave = async (name: string) => {
    if (readOnly) return;
    setIsLoading(true);
    try {
      if (editingCategory) {
        const payload: UpdateCategoryRequestDto = { id: editingCategory.id, name };
        ValidatorService.validate<UpdateCategoryRequestDto>(updateCategorySchema, payload);
        await saveCategoryUseCase.execute(payload);
      } else {
        const payload: CreateCategoryRequestDto = { name };
        ValidatorService.validate<CreateCategoryRequestDto>(createCategorySchema, payload);
        await saveCategoryUseCase.execute(payload);
      }
      setIsFormOpen(false);
      setEditingCategory(null);
      fetchCategories();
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
        const payload: UpdateCategoryRequestDto = { id: categoryToToggle.id, isActive: nextActive };
        ValidatorService.validate<UpdateCategoryRequestDto>(updateCategorySchema, payload);
        await saveCategoryUseCase.execute(payload);
        setCategoryToToggle(null);
        fetchCategories();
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
      setCategoryToDelete(null);
      fetchCategories();
    } catch (err) {
      handleError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      setIsLoading(false);
    }
  };

  return { handleFormSave, handleConfirmToggle, handleDeactivateConfirm };
};
