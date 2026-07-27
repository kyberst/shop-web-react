import { useState, useEffect } from 'react';
import { useForm, UseFormReturn, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useDependencies } from '@/shared/context/dependencies.context';
import { ProductResponseDto as Product } from '@/application/dtos/response/products/product.response.dto';
import { OrderResponseDto as Order } from '@/application/dtos/response/orders/order.response.dto';

const manualOrderItemSchema = z.object({
  productId: z.string().min(1, 'Product ID is required'),
  name: z.string().min(1),
  price: z.number().min(0),
  quantity: z.number().min(1),
  imageUrl: z.string(),
});

const manualOrderSchema = z.object({
  customer: z.string().min(1, 'Customer name is required'),
  customerEmail: z.string().email('Invalid email address'),
  shippingAddress: z.string().min(5, 'Address is too short'),
  items: z.array(manualOrderItemSchema).min(1, 'Please add at least one product to the order'),
});

type ManualOrderFormData = z.infer<typeof manualOrderSchema>;

export interface SelectedItem {
  id?: string;
  productId: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string;
}

export interface UseCreateManualOrderModalReturn {
  form: UseFormReturn<any>;
  selectedItems: SelectedItem[];
  products: Product[];
  loadingProducts: boolean;
  submitting: boolean;
  error: string | null;
  currentProductId: string;
  setCurrentProductId: (id: string) => void;
  currentQuantity: number;
  setCurrentQuantity: (qty: number) => void;
  handleAddItem: () => void;
  handleRemoveItem: (id: string) => void;
  handleCreate: (e?: React.BaseSyntheticEvent) => Promise<void>;
  total: number;
}

interface ModalState {
  products: Product[];
  loadingProducts: boolean;
  submitting: boolean;
  error: string | null;
  currentProductId: string;
  currentQuantity: number;
}

export const useCreateManualOrderModal = (onClose: () => void, onOrderCreated: (order: Order) => void): UseCreateManualOrderModalReturn => {
  const { product, sales, shared } = useDependencies();
  const { getAdminProductsUseCase, productStore } = product;
  const { createAdminOrderUseCase } = sales;
  const { toastStore } = shared;
  const { addToast } = toastStore.useActions();
  const { fetchAdminProducts } = productStore.useActions();

  const form = useForm<ManualOrderFormData>({
    resolver: zodResolver(manualOrderSchema),
    defaultValues: {
      customer: '',
      customerEmail: '',
      shippingAddress: '',
      items: [],
    }
  });

  const { fields, append, remove, update } = useFieldArray({
    control: form.control,
    name: 'items',
  });

  const [state, setState] = useState<ModalState>({
    products: [],
    loadingProducts: false,
    submitting: false,
    error: null,
    currentProductId: '',
    currentQuantity: 1,
  });

  const updateState = (updates: Partial<ModalState>) => {
    setState(prev => ({ ...prev, ...updates }));
  };

  useEffect(() => {
    const fetchProductsList = async () => {
      updateState({ loadingProducts: true });
      try {
        const response = await fetchAdminProducts(getAdminProductsUseCase, { page: 1, limit: 100 });
        updateState({ products: response.items || [] });
      } catch (err) {
        console.error('Failed to load products:', err);
      } finally {
        updateState({ loadingProducts: false });
      }
    };
    fetchProductsList();
  }, [getAdminProductsUseCase, fetchAdminProducts]);

  const handleAddItem = () => {
    if (!state.currentProductId) return;
    const prod = state.products.find(p => p.id === state.currentProductId);
    if (!prod) return;

    const existingIdx = fields.findIndex(item => item.productId === state.currentProductId);
    if (existingIdx > -1) {
      const currentItem = fields[existingIdx];
      update(existingIdx, {
        productId: currentItem.productId,
        name: currentItem.name,
        price: currentItem.price,
        quantity: currentItem.quantity + Number(state.currentQuantity),
        imageUrl: currentItem.imageUrl || '',
      });
    } else {
      append({
        productId: prod.id,
        name: prod.name,
        price: prod.price,
        quantity: Number(state.currentQuantity),
        imageUrl: prod.imageUrl || ''
      });
    }
    updateState({ currentQuantity: 1 });
  };

  const handleRemoveItem = (prodId: string) => {
    const idx = fields.findIndex(item => item.productId === prodId);
    if (idx > -1) remove(idx);
  };

  const handleCreate = async (data: ManualOrderFormData) => {
    updateState({ submitting: true, error: null });
    const total = data.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const orderPayload = {
      id: crypto.randomUUID(),
      userId: '00000000-0000-0000-0000-000000000000',
      ...data,
      total,
      status: 'Pending' as const
    };

    try {
      const created = await createAdminOrderUseCase.execute(orderPayload);
      addToast('Order created successfully', 'success');
      onOrderCreated(created);
      onClose();
    } catch (err) {
      updateState({ error: err instanceof Error ? err.message : 'Failed to create manual order' });
    } finally {
      updateState({ submitting: false });
    }
  };

  const total = (fields as SelectedItem[]).reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const itemsError = form.formState.errors.items?.message as string | undefined;

  return {
    form,
    selectedItems: fields as any[],
    products: state.products,
    loadingProducts: state.loadingProducts,
    submitting: state.submitting,
    error: state.error || itemsError || null,
    currentProductId: state.currentProductId,
    setCurrentProductId: (id: string) => updateState({ currentProductId: id }),
    currentQuantity: state.currentQuantity,
    setCurrentQuantity: (qty: number) => updateState({ currentQuantity: qty }),
    handleAddItem,
    handleRemoveItem,
    handleCreate: form.handleSubmit(handleCreate),
    total
  };
};
