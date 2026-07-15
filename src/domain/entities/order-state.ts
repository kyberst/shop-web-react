import { Order } from './order.entity';
import { OrderStatus } from '@/shared/enums/orders/order-status.enum';

export interface OrderState {
  orders: Order[];
  isLoading: boolean;
  setOrders: (orders: Order[]) => void;
  setIsLoading: (isLoading: boolean) => void;
  addOrder: (order: Order) => void;
  updateOrder: (order: Order) => void;
  updateOrderStatus: (id: string, status: OrderStatus) => void;
}
