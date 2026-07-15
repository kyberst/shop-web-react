import { apiClient } from '@/shared/http/api-client';
import { buildQueryString } from '@/infrastructure/utils/build-query-string';
import { OrderResponseDto as Order } from '@/application/dtos/response/orders/order.response.dto';
import { FindAllOrdersRequestDto as OrderQueryOptions } from '@/application/dtos/request/orders/find-all-orders.request.dto';
import { PaginatedData } from '@/domain/entities/pagination.entity';

export async function getAllOrders(options?: OrderQueryOptions): Promise<PaginatedData<Order>> {
  const qStr = buildQueryString(options);
  return await apiClient.get<PaginatedData<Order>>(`/api/orders${qStr}`);
}
