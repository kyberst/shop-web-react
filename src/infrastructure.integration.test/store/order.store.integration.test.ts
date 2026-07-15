import { describe, it, expect, beforeEach } from 'vitest';
import { useOrderStore } from '../../infrastructure/store/order.store';
import { OrderResponseDto as Order } from '@/application/dtos/response/orders/order.response.dto';

describe('useOrderStore', () => {
  const mockOrder: Order = {
    id: '1',
    customer: 'John Doe',
    customerEmail: 'john@example.com',
    userId: 'user1',
    date: '2023-10-01',
    total: 100,
    status: 'Pending',
    items: [],
  };

  beforeEach(() => {
    useOrderStore.getState().setOrders([]);
    useOrderStore.getState().setIsLoading(false);
  });

  it('should initialize with empty orders', () => {
    expect(useOrderStore.getState().orders).toEqual([]);
    expect(useOrderStore.getState().isLoading).toBe(false);
  });

  it('should set orders', () => {
    useOrderStore.getState().setOrders([mockOrder]);
    expect(useOrderStore.getState().orders).toEqual([mockOrder]);
  });

  it('should set loading state', () => {
    useOrderStore.getState().setIsLoading(true);
    expect(useOrderStore.getState().isLoading).toBe(true);
  });

  it('should add an order', () => {
    useOrderStore.getState().addOrder(mockOrder);
    expect(useOrderStore.getState().orders).toEqual([mockOrder]);
  });

  it('should update order status', () => {
    useOrderStore.getState().addOrder(mockOrder);
    useOrderStore.getState().updateOrderStatus(mockOrder.id, 'Shipped');
    
    const orders = useOrderStore.getState().orders;
    expect(orders[0].status).toBe('Shipped');
  });
});
