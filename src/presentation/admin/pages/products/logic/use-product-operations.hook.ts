import { AppError } from '@/shared/errors/app-error';
import { AdminProductResponseDto as AdminProduct } from '@/application/dtos/response/products/admin-product.response.dto';
import { ValidatorService } from '@/shared/validation/validator.service';
import { createProductSchema } from '@/application/validation/schemas/create-product.schema';
import { updateProductSchema } from '@/application/validation/schemas/update-product.schema';
import { CreateProductRequestDto } from '@/application/dtos/request/products/create-product.request.dto';
import { UpdateProductRequestDto } from '@/application/dtos/request/products/update-product.request.dto';
import { useDependencies } from '@/shared/context/dependencies.context';

interface ProductOperationsProps {
  readOnly: boolean;
  setIsLoading: (loading: boolean) => void;
  setIsFormOpen: (open: boolean) => void;
  setEditingProduct: (product: AdminProduct | null) => void;
  setProductToToggle: (product: AdminProduct | null) => void;
  setProductToDelete: (product: AdminProduct | null) => void;
  editingProduct: AdminProduct | null;
  productToToggle: AdminProduct | null;
  productToDelete: AdminProduct | null;
  fetchProducts: () => void;
  handleError: (err: Error, context?: string) => void;
}

export const useProductOperations = (props: ProductOperationsProps) => {
  const { product: { saveProductUseCase, deleteProductUseCase } } = useDependencies();
  const {
    readOnly, setIsLoading,
    setIsFormOpen, setEditingProduct, setProductToToggle, setProductToDelete,
    editingProduct, productToToggle, productToDelete, fetchProducts, handleError
  } = props;

  const handleFormSave = async (productData: Partial<AdminProduct>) => {
    if (readOnly) return;
    setIsLoading(true);
    try {
      if (editingProduct) {
        const payload: UpdateProductRequestDto = { 
          ...productData, 
          id: editingProduct.id 
        } as UpdateProductRequestDto;
        ValidatorService.validate<UpdateProductRequestDto>(updateProductSchema, payload);
        await saveProductUseCase.execute(payload);
      } else {
        const payload = productData as CreateProductRequestDto;
        ValidatorService.validate<CreateProductRequestDto>(createProductSchema, payload);
        await saveProductUseCase.execute(payload);
      }
      setIsFormOpen(false);
      setEditingProduct(null);
      fetchProducts();
    } catch (err) {
      if (err instanceof AppError && err.code === 'VALIDATION_ERROR') throw err;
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
      setProductToDelete(null);
      fetchProducts();
    } catch (err) {
      handleError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      setIsLoading(false);
    }
  };

  return { handleFormSave, handleConfirmToggle, handleConfirmDelete };
};
