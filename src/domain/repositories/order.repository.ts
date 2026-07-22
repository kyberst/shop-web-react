import { OrderEntity } from '@/domain/entities/order.entity';
import { PaginatedData } from '@/domain/entities/pagination.entity';
import { OrderQuery } from '@/domain/types/order-query';
import { OrderCreationParams } from '@/domain/types/order-creation.params';

export abstract class OrderRepository {
  abstract getAll(options?: OrderQuery): Promise<PaginatedData<OrderEntity>>;
  abstract updateStatus(id: string, status: string): Promise<void>;
  abstract createAdminOrder(orderData: OrderCreationParams): Promise<OrderEntity>;
}


