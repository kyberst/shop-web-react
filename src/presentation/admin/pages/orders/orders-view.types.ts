import { OrderResponseDto as Order } from '@/application/dtos/response/orders/order.response.dto';
import { AuthUserResponseDto as AuthUser } from '@/application/dtos/response/auth/auth-user.response.dto';

export interface AdminOrdersViewProps {
  t: any;
  user: AuthUser | null;
  filteredOrders: Order[];
  totalItems: number;
  limit: number;
  setPageSize: (val: number) => void;
  currentPage: number;
  setCurrentPage: (val: number) => void;
  totalPages: number;
  handleStatusChange: (id: string, status: string) => void;
  getStatusColor: (status: string) => string;
  selectedOrder: Order | null;
  setSelectedOrder: (order: Order | null) => void;
}
