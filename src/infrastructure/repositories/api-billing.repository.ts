import { BillingRepository } from '@/domain/repositories/billing.repository';
import { CheckoutData } from '@/domain/interfaces/checkout-data.interface';
import { CheckoutResult } from '@/domain/interfaces/checkout-result.interface';
import { IHttpClient } from '@/shared/interfaces/core/http-client.interface';

/**
 * Implementation of Billing Repository
 */
export class ApiBillingRepository implements BillingRepository {
  constructor(private httpClient: IHttpClient) {}

  async checkout(orderData: CheckoutData): Promise<CheckoutResult> {
    return await this.httpClient.post<CheckoutResult>('/api/billing/checkout', orderData);
  }

  async createPaymentIntent(items: { price: number; quantity: number }[]): Promise<{ clientSecret: string }> {
    return await this.httpClient.post<{ clientSecret: string }>('/api/billing/create-payment-intent', { items });
  }
}
