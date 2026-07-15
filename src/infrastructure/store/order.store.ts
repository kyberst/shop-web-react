import { create } from 'zustand';
import { OrderState } from '@/domain/entities/order-state';

export const useOrderStore = create<OrderState>((set) => ({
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
