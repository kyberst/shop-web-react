import { apiClient } from '@/shared/http/api-client';
import { OrderStatus } from '@/shared/enums/orders/order-status.enum';

export async function updateOrderStatus(id: string, status: OrderStatus | string): Promise<void> {
  await apiClient.patch(`/api/orders/${id}/status`, { status });
}
