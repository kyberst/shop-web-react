import { BillingRepository, CheckoutData, CheckoutResult } from '@/domain/repositories/billing.repository';
import { checkout } from '@/infrastructure/methods/billing/checkout';

/**
 * Implementation of Billing Repository using modular API function
 */
export class ApiBillingRepository implements BillingRepository {
  async checkout(orderData: CheckoutData): Promise<CheckoutResult> {
    return await checkout(orderData);
  }
}
