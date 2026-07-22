import { useState, useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { TFunction } from 'i18next';
import { errorLogger } from '@/shared/errors/error-logger';
import { AdminProductResponseDto as AdminProduct } from '@/application/dtos/response/products/admin-product.response.dto';
import { ProductFormModalProps } from './product-form-modal.types';

export interface UseProductFormModalReturn {
  t: TFunction;
  name: string;
  setName: (val: string) => void;
  description: string;
  setDescription: (val: string) => void;
  price: number;
  setPrice: (val: number) => void;
  category: string;
  setCategory: (val: string) => void;
  moq: number;
  setMoq: (val: number) => void;
  imageUrl: string;
  setImageUrl: (val: string) => void;
  supplierName: string;
  setSupplierName: (val: string) => void;
  supplierCountry: string;
  setSupplierCountry: (val: string) => void;
  isTradeAssurance: boolean;
  setIsTradeAssurance: (val: boolean) => void;
  isVerified: boolean;
  setIsVerified: (val: boolean) => void;
  errors: Record<string, string>;
  categoryOptions: { id: string; name: string }[];
  handleSubmit: (e: React.FormEvent) => Promise<void>;
}

export const useProductFormModal = ({
  isOpen,
  product,
  categories,
  onSave,
}: Pick<ProductFormModalProps, 'isOpen' | 'product' | 'categories' | 'onSave'>): UseProductFormModalReturn => {
  const { t } = useTranslation();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState(1);
  const [category, setCategory] = useState('');
  const [moq, setMoq] = useState(1);
  const [imageUrl, setImageUrl] = useState('');
  const [supplierName, setSupplierName] = useState('');
  const [supplierCountry, setSupplierCountry] = useState('CN');
  const [isTradeAssurance, setIsTradeAssurance] = useState(true);
  const [isVerified, setIsVerified] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const categoryOptions = useMemo(() => {
    return categories.map((cat) => ({ id: cat.name, name: cat.name }));
  }, [categories]);

  useEffect(() => {
    if (isOpen) {
      setErrors({});
    }
    if (product) {
      setName(product.name || '');
      setDescription(product.description || '');
      setPrice(product.price || 0);
      setCategory(product.category || (categories[0]?.name || ''));
      setMoq(product.moq || 1);
      setImageUrl(product.imageUrl || '');
      setSupplierName(product.supplierName || '');
      setSupplierCountry(product.supplierCountry || 'CN');
      setIsTradeAssurance(product.isTradeAssurance !== false);
      setIsVerified(product.isVerified !== false);
    } else {
      setName('');
      setDescription('');
      setPrice(10);
      setCategory(categories[0]?.name || 'Electronics');
      setMoq(10);
      setImageUrl('');
      setSupplierName('');
      setSupplierCountry('CN');
      setIsTradeAssurance(true);
      setIsVerified(true);
    }
  }, [product, categories, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const formData = {
      id: product?.id || 'temp-id',
      name,
      description,
      price: Number(price),
      category,
      moq: Number(moq),
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1557862921-37829c790f19?auto=format&fit=crop&q=80&w=400',
      supplierName: supplierName || undefined,
      supplierCountry: supplierCountry || undefined,
      isTradeAssurance,
      isVerified,
    };

    try {
      const { id: _, ...saveData } = formData;
      await onSave(saveData as Omit<AdminProduct, 'id'>);
    } catch (err) {
      if (typeof err === 'object' && err !== null && 'code' in err && err.code === 'VALIDATION_ERROR' && 'errorDetails' in err && Array.isArray(err.errorDetails)) {
        const newErrors: Record<string, string> = {};
        interface AjvError {
          instancePath: string;
          message?: string;
          keyword: string;
          params?: Record<string, any>;
        }
        (err.errorDetails as AjvError[]).forEach((detail) => {
          const field = detail.instancePath.replace('/', '') || detail.params?.missingProperty || 'form';
          // Using i18n for error messages based on keyword or field
          const messageKey = `admin.productForm.errors.${field}.${detail.keyword}`;
          // Attempt to translate, fallback to a default error if missing, or use ajv message
          const translated = t(messageKey, { defaultValue: '' });
          newErrors[field] = translated || detail.message || 'Invalid value';
        });
        setErrors(newErrors);
      } else {
        errorLogger.log(err instanceof Error ? err : new Error(String(err)), 'ProductFormModal.handleSubmit');
      }
    }
  };

  return {
    t,
    name,
    setName,
    description,
    setDescription,
    price,
    setPrice,
    category,
    setCategory,
    moq,
    setMoq,
    imageUrl,
    setImageUrl,
    supplierName,
    setSupplierName,
    supplierCountry,
    setSupplierCountry,
    isTradeAssurance,
    setIsTradeAssurance,
    isVerified,
    setIsVerified,
    errors,
    categoryOptions,
    handleSubmit,
  };
};
