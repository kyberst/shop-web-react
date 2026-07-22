import { OrderRepository } from '@/domain/repositories/order.repository';
import { OrderEntity } from '@/domain/entities/order.entity';
import { CreateManualOrderRequestDto } from '@/application/dtos/request/orders/create-manual-order.request.dto';
import { OrderCreationParams } from '@/domain/types/order-creation.params';

export class CreateAdminOrderUseCase {
  constructor(private orderRepository: OrderRepository) {}

  async execute(orderData: CreateManualOrderRequestDto): Promise<OrderEntity> {
    const params: OrderCreationParams = {
      id: orderData.id,
      items: orderData.items.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
        price: item.price
      })),
      userId: orderData.userId,
      customer: orderData.customer,
      customerEmail: orderData.customerEmail,
      shippingAddress: orderData.shippingAddress,
      total: orderData.total,
      status: orderData.status
    };
    
    return await this.orderRepository.createAdminOrder(params);
  }
}
