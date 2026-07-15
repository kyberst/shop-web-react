import { OrderResponseDto as Order } from '@/application/dtos/response/orders/order.response.dto';

export interface DashboardActivityProps {
  orders: Order[];
  t: (key: string, options?: Record<string, string | number | boolean>) => string;
}
