import { OrderRepository } from '@/domain/repositories/order.repository';
import { FindAllOrdersRequestDto } from '@/application/dtos/request/orders/find-all-orders.request.dto';
import { OrderEntity } from '@/domain/entities/order.entity';
import { PaginatedData } from '@/domain/entities/pagination.entity';

export class GetAdminOrdersUseCase {
  constructor(private orderRepository: OrderRepository) {}

  async execute(options?: FindAllOrdersRequestDto): Promise<PaginatedData<OrderEntity>> {
    return await this.orderRepository.getAll(options);
  }
}


