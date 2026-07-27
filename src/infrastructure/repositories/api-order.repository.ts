import { OrderRepository } from '@/domain/repositories/order.repository';
import { OrderQuery } from '@/domain/types/order-query';
import { OrderEntity } from '@/domain/entities/order.entity';
import { PaginatedData } from '@/domain/entities/pagination.entity';
import { OrderMapper, ApiOrderDto } from '@/infrastructure/mappers/order.mapper';
import { OrderCreationParams } from '@/domain/types/order-creation.params';
import { IHttpClient } from '@/shared/interfaces/core/http-client.interface';
import { buildQueryString } from '@/infrastructure/utils/build-query-string';

/**
 * Implementation of Order Repository
 */
export class ApiOrderRepository implements OrderRepository {
  constructor(private httpClient: IHttpClient) {}

  async getAll(options?: OrderQuery): Promise<PaginatedData<OrderEntity>> {
    const qStr = buildQueryString(options);
    const rawData = await this.httpClient.get<PaginatedData<ApiOrderDto>>(`/api/orders${qStr}`);
    return {
      items: OrderMapper.toDomainList(rawData.items),
      total: rawData.total,
      page: rawData.page,
      limit: rawData.limit || (rawData as any).pageSize,
    };
  }

  async updateStatus(id: string, status: string): Promise<void> {
    await this.httpClient.patch(`/api/orders/${id}/status`, { status });
  }

  async createAdminOrder(orderData: OrderCreationParams): Promise<OrderEntity> {
    const rawData = await this.httpClient.post<ApiOrderDto>('/api/orders/admin', orderData);
    return OrderMapper.toDomain(rawData);
  }
}


