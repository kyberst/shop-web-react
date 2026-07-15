import { OrderEntity } from '@/domain/entities/order.entity';
import { PaginatedData } from '@/domain/entities/pagination.entity';
import { OrderQuery } from '../types/order-query';

export abstract class OrderRepository {
  abstract getAll(options?: OrderQuery): Promise<PaginatedData<OrderEntity>>;
  abstract updateStatus(id: string, status: string): Promise<void>;
}

