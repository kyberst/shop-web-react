import { OrderResponseDto as Order } from '@/application/dtos/response/orders/order.response.dto';

export interface DashboardFunnelProps {
  orders: Order[];
  t: (key: string) => string;
}
