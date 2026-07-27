import { create } from 'zustand';
import { OrderState } from '@/domain/entities/order-state';
import { OrderStoreHooks, OrderActions } from '@/shared/interfaces/store/order-store-hooks.interface';

export const useOrderStoreRaw = create<OrderState>((set) => ({
  orders: [],
  isLoading: false,

  setOrders: (orders) => set({ orders }),
  setIsLoading: (isLoading) => set({ isLoading }),

  addOrder: (order) => set((state) => ({ 
    orders: [order, ...state.orders] 
  })),

  updateOrder: (order) => set((state) => ({
    orders: state.orders.map((o) => (o.id === order.id ? order : o)),
  })),

  updateOrderStatus: (id, status) => set((state) => ({
    orders: state.orders.map((o) => (o.id === id ? { ...o, status } : o)),
  })),
}));


const stableActions: OrderActions = {

      setOrders: useOrderStoreRaw.getState().setOrders,
      updateOrderStatus: useOrderStoreRaw.getState().updateOrderStatus,
      addOrder: useOrderStoreRaw.getState().addOrder,
      updateOrder: useOrderStoreRaw.getState().updateOrder,
      setIsLoading: useOrderStoreRaw.getState().setIsLoading,
      fetchOrders: async (useCase, options) => {
        useOrderStoreRaw.getState().setIsLoading(true);
        try {
          const response = await useCase.execute(options);
          useOrderStoreRaw.getState().setOrders(response.items);
          return response;
        } finally {
          useOrderStoreRaw.getState().setIsLoading(false);
        }
      },
    
};

export const orderStoreHooks: OrderStoreHooks = {
  useOrders: () => useOrderStoreRaw((state) => state.orders),
  useIsLoading: () => useOrderStoreRaw((state) => state.isLoading),
  useActions: (): OrderActions => stableActions
};
