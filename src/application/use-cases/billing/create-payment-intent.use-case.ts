import { BillingRepository } from '@/domain/repositories/billing.repository';
import { PaymentIntentItemDto } from '@/application/dtos/request/billing/create-payment-intent.request.dto';

/**
 * Use case to create or retrieve a payment intent client secret
 */
export class CreatePaymentIntentUseCase {
  constructor(private billingRepository: BillingRepository) {}

  async execute(items: PaymentIntentItemDto[]): Promise<{ clientSecret: string }> {
    // Validate items exist and have valid prices/quantities
    if (!items || items.length === 0) {
      throw new Error('Cannot create a payment intent with an empty items list.');
    }

    for (const item of items) {
      if (item.price <= 0 || item.quantity <= 0) {
        throw new Error('Invalid item price or quantity in payment intent request.');
      }
    }

    return await this.billingRepository.createPaymentIntent(items);
  }
}
