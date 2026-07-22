import { BillingRepository } from '@/domain/repositories/billing.repository';
import { CheckoutResult } from '@/domain/interfaces/checkout-result.interface';
import { OrderEntity } from '@/domain/entities/order.entity';
import { CartItemEntity } from '@/domain/entities/cart-item.entity';
import { CheckoutRequestDto as CheckoutDto } from '@/application/dtos/request/billing/checkout.request.dto';

/**
 * Use case to process the checkout
 */
export class CheckoutUseCase {
  constructor(private billingRepository: BillingRepository) {}

  async execute(orderData: CheckoutDto): Promise<CheckoutResult> {
        
    // Validate business rules
    let total = 0;
    for (const item of orderData.items) {
      CartItemEntity.validateQuantity(item.name, item.quantity, item.moq || 1);
      total += item.price * item.quantity;
    }
    OrderEntity.validateTotal(total);

    return await this.billingRepository.checkout(orderData);
  }
}
