import { OrderRepository } from '@/domain/repositories/order.repository';

export class UpdateOrderStatusUseCase {
  constructor(private orderRepository: OrderRepository) {}

  async execute(id: string, status: string): Promise<void> {
    await this.orderRepository.updateStatus(id, status);
  }
}
