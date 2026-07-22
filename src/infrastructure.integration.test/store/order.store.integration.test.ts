import { describe, it, expect, beforeEach } from 'vitest';
import { useOrderStoreRaw } from '@/infrastructure/store/order.store';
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
    useOrderStoreRaw.getState().setOrders([]);
    useOrderStoreRaw.getState().setIsLoading(false);
  });

  it('should initialize with empty orders', () => {
    expect(useOrderStoreRaw.getState().orders).toEqual([]);
    expect(useOrderStoreRaw.getState().isLoading).toBe(false);
  });

  it('should set orders', () => {
    useOrderStoreRaw.getState().setOrders([mockOrder]);
    expect(useOrderStoreRaw.getState().orders).toEqual([mockOrder]);
  });

  it('should set loading state', () => {
    useOrderStoreRaw.getState().setIsLoading(true);
    expect(useOrderStoreRaw.getState().isLoading).toBe(true);
  });

  it('should add an order', () => {
    useOrderStoreRaw.getState().addOrder(mockOrder);
    expect(useOrderStoreRaw.getState().orders).toEqual([mockOrder]);
  });

  it('should update order status', () => {
    useOrderStoreRaw.getState().addOrder(mockOrder);
    useOrderStoreRaw.getState().updateOrderStatus(mockOrder.id, 'Shipped');
    
    const orders = useOrderStoreRaw.getState().orders;
    expect(orders[0].status).toBe('Shipped');
  });
});
