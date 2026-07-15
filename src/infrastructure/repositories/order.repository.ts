import { Order } from '@/infrastructure/store/order.store';
import { PaginatedData } from '@/domain/entities/pagination.entity';

export interface OrderQueryOptions {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface IOrderRepository {
  getAll(options?: OrderQueryOptions): Promise<PaginatedData<Order>>;
  updateStatus(id: string, status: string): Promise<void>;
}
