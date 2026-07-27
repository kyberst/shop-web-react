import { Order } from '@/domain/entities/order.entity';
import { GetAdminOrdersUseCase } from '@/application/use-cases/orders/get-admin-orders.use-case';
import { FindAllOrdersRequestDto } from '@/application/dtos/request/orders/find-all-orders.request.dto';
import { PaginatedData } from '@/domain/entities/pagination.entity';

export interface OrderActions {
  setOrders(orders: Order[]): void;
  updateOrderStatus(orderId: string, status: string): void;
  addOrder(order: Order): void;
  updateOrder(order: Order): void;
  setIsLoading(isLoading: boolean): void;
  fetchOrders(useCase: GetAdminOrdersUseCase, options?: FindAllOrdersRequestDto): Promise<PaginatedData<Order>>;
}

export interface OrderStoreHooks {
  useOrders(): Order[];
  useIsLoading(): boolean;
  useActions(): OrderActions;
}
