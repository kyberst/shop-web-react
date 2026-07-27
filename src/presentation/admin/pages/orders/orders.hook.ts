import { useState, useMemo, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { OrderResponseDto as Order } from '@/application/dtos/response/orders/order.response.dto';
import { usePermissions } from '@/presentation/shared/hooks/use-permissions.hook';
import { useDependencies } from '@/shared/context/dependencies.context';

/**
 * Hook to manage the Admin Orders logic with backend pagination
 */
export const useAdminOrders = () => {
  const { sales, auth } = useDependencies();
  const { 
    getAdminOrdersUseCase: getOrdersUseCase, 
    updateOrderStatusUseCase, 
    orderStore 
  } = sales;
  const { authStore } = auth;
  const { t } = useTranslation();
  const orders = orderStore.useOrders();
  const { setOrders, updateOrderStatus: storeUpdateStatus, fetchOrders: storeFetchOrders } = orderStore.useActions();
  const user = authStore.useUser();
  const { isReadOnly } = usePermissions();
  const readOnly = isReadOnly();
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  // Pagination states
  const [limit, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  const filteredOrders = useMemo(() => {
    if (user?.role === 'user') {
      return orders.filter((order) => order.userId === user.id);
    }
    return orders;
  }, [orders, user]);

  // Fetch orders from API with pagination
  useEffect(() => {
    const fetchOrders = async () => {
      setIsLoading(true);
      try {
        const response = await storeFetchOrders(getOrdersUseCase, {
          page: currentPage,
          limit: limit
        });
        setTotalItems(response.total);
      } catch (err) {
        // Error handled globally
      } finally {
        setIsLoading(false);
      }
    };
    fetchOrders();
  }, [currentPage, limit, storeFetchOrders, getOrdersUseCase, refreshKey]);

  // Reset to first page when limit changes
  useEffect(() => {
    setCurrentPage(1);
  }, [limit]);

  const handleStatusChange = async (orderId: string, status: string) => {
    if (readOnly) return;
    try {
      await updateOrderStatusUseCase.execute(orderId, status as 'Pending' | 'Shipped' | 'Delivered');
      storeUpdateStatus(orderId, status as 'Pending' | 'Shipped' | 'Delivered');
    } catch (err) {
      // Error handled globally
    }
  };

  const getStatusColor = (status: string) => {
    if (status === 'Pending') return 'bg-yellow-50 text-yellow-700 border border-yellow-100';
    if (status === 'Shipped') return 'bg-blue-50 text-blue-700 border border-blue-100';
    if (status === 'Delivered') return 'bg-green-50 text-green-700 border border-green-100';
    return 'bg-gray-50 text-gray-700';
  };

  const totalPages = Math.ceil(totalItems / limit);

  const state = {
    orders,
    user,
    selectedOrder,
    filteredOrders,
    totalItems,
    limit,
    currentPage,
    totalPages,
    isLoading,
    isCreateModalOpen,
    isReadOnly: readOnly,
  };

  const actions = {
    setSelectedOrder,
    setPageSize,
    setCurrentPage,
    getStatusColor,
    handleStatusChange,
    setIsCreateModalOpen,
    onOrderCreated: () => setRefreshKey(prev => prev + 1),
  };

  return {
    t,
    state,
    actions
  };
};

