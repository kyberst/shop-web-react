import { useState, useEffect } from 'react';
import { useDependencies } from '@/shared/context/dependencies.context';
import { ProductResponseDto as Product } from '@/application/dtos/response/products/product.response.dto';
import { OrderResponseDto as Order } from '@/application/dtos/response/orders/order.response.dto';

export interface SelectedItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string;
}

export const useCreateManualOrderModal = (onClose: () => void, onOrderCreated: (order: Order) => void) => {
  const { product, sales, shared } = useDependencies();
  const { getAdminProductsUseCase } = product;
  const { createAdminOrderUseCase } = sales;
  const { useToastStore } = shared;
  const { addToast } = useToastStore();

  const [customer, setCustomer] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [selectedItems, setSelectedItems] = useState<SelectedItem[]>([]);
  
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // For item selection form
  const [currentProductId, setCurrentProductId] = useState('');
  const [currentQuantity, setCurrentQuantity] = useState(1);

  useEffect(() => {
    const fetchProductsList = async () => {
      setLoadingProducts(true);
      try {
        const response = await getAdminProductsUseCase.execute({ page: 1, limit: 100 });
        setProducts(response.items || []);
      } catch (err) {
        console.error('Failed to load products:', err);
      } finally {
        setLoadingProducts(false);
      }
    };
    fetchProductsList();
  }, [getAdminProductsUseCase]);

  const handleAddItem = () => {
    if (!currentProductId) return;
    const prod = products.find(p => p.id === currentProductId);
    if (!prod) return;

    const existingIdx = selectedItems.findIndex(item => item.productId === currentProductId);
    if (existingIdx > -1) {
      const updated = [...selectedItems];
      updated[existingIdx].quantity += Number(currentQuantity);
      setSelectedItems(updated);
    } else {
      setSelectedItems([
        ...selectedItems,
        {
          productId: prod.id,
          name: prod.name,
          price: prod.price,
          quantity: Number(currentQuantity),
          imageUrl: prod.imageUrl || ''
        }
      ]);
    }
    setCurrentQuantity(1);
  };

  const handleRemoveItem = (prodId: string) => {
    setSelectedItems(selectedItems.filter(item => item.productId !== prodId));
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer.trim() || !customerEmail.trim() || !shippingAddress.trim()) {
      setError('Please fill in all customer details');
      return;
    }
    if (selectedItems.length === 0) {
      setError('Please add at least one product to the order');
      return;
    }

    setSubmitting(true);
    setError(null);

    const total = selectedItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const orderPayload = {
      id: crypto.randomUUID(),
      userId: '00000000-0000-0000-0000-000000000000', // Admin created
      customer,
      customerEmail,
      shippingAddress,
      items: selectedItems,
      total,
      status: 'Pending'
    };

    try {
      const created = await createAdminOrderUseCase.execute(orderPayload);
      addToast('Order created successfully', 'success');
      onOrderCreated(created);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create manual order');
    } finally {
      setSubmitting(false);
    }
  };

  const total = selectedItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return {
    customer, setCustomer,
    customerEmail, setCustomerEmail,
    shippingAddress, setShippingAddress,
    selectedItems,
    products,
    loadingProducts,
    submitting,
    error,
    currentProductId, setCurrentProductId,
    currentQuantity, setCurrentQuantity,
    handleAddItem,
    handleRemoveItem,
    handleCreate,
    total
  };
};
