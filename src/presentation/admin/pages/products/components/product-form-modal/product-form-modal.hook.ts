import { useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { TFunction } from 'i18next';
import { useForm, UseFormReturn } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { errorLogger } from '@/shared/errors/error-logger';
import { AdminProductResponseDto as AdminProduct } from '@/application/dtos/response/products/admin-product.response.dto';
import { ProductFormModalProps } from './product-form-modal.types';

const productSchema = z.object({
  name: z.string().min(1, 'Required'),
  description: z.string().min(1, 'Required'),
  price: z.number().min(0.01, 'Must be positive'),
  category: z.string().min(1, 'Required'),
  moq: z.number().min(1, 'Must be at least 1'),
  imageUrl: z.string().url('Invalid URL').or(z.string().length(0)),
  supplierName: z.string().optional(),
  supplierCountry: z.string().min(1, 'Required'),
  isTradeAssurance: z.boolean(),
  isVerified: z.boolean(),
});

type ProductFormData = z.infer<typeof productSchema>;

export interface UseProductFormModalReturn {
  t: TFunction;
  form: UseFormReturn<ProductFormData>;
  categoryOptions: { id: string; name: string }[];
  onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
  errors: Record<string, string>;
}

export const useProductFormModal = ({
  isOpen,
  product,
  categories,
  onSave,
}: Pick<ProductFormModalProps, 'isOpen' | 'product' | 'categories' | 'onSave'>): UseProductFormModalReturn => {
  const { t } = useTranslation();

  const form = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: '',
      description: '',
      price: 1,
      category: categories[0]?.name || '',
      moq: 1,
      imageUrl: '',
      supplierName: '',
      supplierCountry: 'CN',
      isTradeAssurance: true,
      isVerified: true,
    },
  });

  const categoryOptions = useMemo(() => {
    return categories.map((cat) => ({ id: cat.name, name: cat.name }));
  }, [categories]);

  useEffect(() => {
    if (isOpen) {
      if (product) {
        form.reset({
          name: product.name || '',
          description: product.description || '',
          price: product.price || 0,
          category: product.category || (categories[0]?.name || ''),
          moq: product.moq || 1,
          imageUrl: product.imageUrl || '',
          supplierName: product.supplierName || '',
          supplierCountry: product.supplierCountry || 'CN',
          isTradeAssurance: product.isTradeAssurance !== false,
          isVerified: product.isVerified !== false,
        });
      } else {
        form.reset({
          name: '',
          description: '',
          price: 10,
          category: categories[0]?.name || 'Electronics',
          moq: 10,
          imageUrl: '',
          supplierName: '',
          supplierCountry: 'CN',
          isTradeAssurance: true,
          isVerified: true,
        });
      }
    }
  }, [product, categories, isOpen, form]);

  const onSubmit = async (data: ProductFormData) => {
    const saveData = {
      ...data,
      imageUrl: data.imageUrl || 'https://images.unsplash.com/photo-1557862921-37829c790f19?auto=format&fit=crop&q=80&w=400',
    };

    try {
      await onSave(saveData as Omit<AdminProduct, 'id'>);
    } catch (err) {
      if (typeof err === 'object' && err !== null && 'code' in err && err.code === 'VALIDATION_ERROR' && 'errorDetails' in err && Array.isArray(err.errorDetails)) {
        interface AjvError {
          instancePath: string;
          message?: string;
          keyword: string;
          params?: Record<string, any>;
        }
        (err.errorDetails as AjvError[]).forEach((detail) => {
          const field = (detail.instancePath.replace('/', '') || detail.params?.missingProperty || 'root') as keyof ProductFormData;
          const messageKey = `admin.productForm.errors.${field}.${detail.keyword}`;
          const translated = t(messageKey, { defaultValue: '' });
          form.setError(field, { message: translated || detail.message || 'Invalid value' });
        });
      } else {
        errorLogger.log(err instanceof Error ? err : new Error(String(err)), 'ProductFormModal.onSubmit');
      }
    }
  };

  // Map react-hook-form errors to a simple record for backward compatibility if needed, 
  // though it's better to use form.formState.errors directly in the view.
  const errors: Record<string, string> = {};
  Object.keys(form.formState.errors).forEach((key) => {
    const error = form.formState.errors[key as keyof ProductFormData];
    if (error?.message) {
      errors[key] = error.message;
    }
  });

  return {
    t,
    form,
    categoryOptions,
    onSubmit: form.handleSubmit(onSubmit),
    errors,
  };
};
