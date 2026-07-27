import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useForm, UseFormReturn } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { CategoryResponseDto as Category } from '@/application/dtos/response/categories/category.response.dto';

const categorySchema = z.object({
  name: z.string().min(1, 'Required').max(50, 'Too long'),
});

type CategoryFormData = z.infer<typeof categorySchema>;

export interface UseCategoryFormReturn {
  form: UseFormReturn<CategoryFormData>;
  onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
  t: any;
}

export const useCategoryFormModal = (
  isOpen: boolean,
  category: Category | null,
  onSave: (name: string) => void
): UseCategoryFormReturn => {
  const { t } = useTranslation();
  const form = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: '',
    },
  });

  useEffect(() => {
    if (isOpen) {
      form.reset({
        name: category ? category.name : '',
      });
    }
  }, [isOpen, category, form]);

  const onSubmit = (data: CategoryFormData) => {
    onSave(data.name.trim());
  };

  return {
    form,
    onSubmit: form.handleSubmit(onSubmit),
    t,
  };
};
