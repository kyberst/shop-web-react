import { OrderRepository } from '@/domain/repositories/order.repository';
import { FindAllOrdersRequestDto } from '@/application/dtos/request/orders/find-all-orders.request.dto';
import { OrderEntity } from '@/domain/entities/order.entity';
import { PaginatedData } from '@/domain/entities/pagination.entity';
import { getAllOrders } from '@/infrastructure/methods/orders/get-all';
import { updateOrderStatus } from '@/infrastructure/methods/orders/update-status';
import { OrderMapper } from '@/infrastructure/mappers/order.mapper';

/**
 * Implementation of Order Repository using modular API functions
 */
export class ApiOrderRepository implements OrderRepository {
  async getAll(options?: FindAllOrdersRequestDto): Promise<PaginatedData<OrderEntity>> {
    const rawData = await getAllOrders(options);
    return {
      items: OrderMapper.toDomainList(rawData.items),
      total: rawData.total,
      page: rawData.page,
      limit: rawData.limit,
    };
  }

  async updateStatus(id: string, status: string): Promise<void> {
    await updateOrderStatus(id, status);
  }
}

