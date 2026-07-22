import { OrderStatus } from '@/shared/enums/orders/order-status.enum';

export interface OrderItemCreationParams {
  productId: string;
  quantity: number;
  price: number;
}

export interface OrderCreationParams {
  id: string;
  items: OrderItemCreationParams[];
  userId?: string;
  customer: string;
  customerEmail: string;
  shippingAddress: string;
  total: number;
  status: string | OrderStatus;
}
