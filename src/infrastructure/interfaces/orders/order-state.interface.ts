import { OrderResponseDto as Order } from '@/application/dtos/response/orders/order.response.dto';

export interface OrderState {
  orders: Order[];
  isLoading: boolean;
  setOrders: (orders: Order[]) => void;
  setIsLoading: (isLoading: boolean) => void;
  addOrder: (order: Order) => void;
  updateOrder: (order: Order) => void;
  updateOrderStatus: (id: string, status: Order['status']) => void;
}
