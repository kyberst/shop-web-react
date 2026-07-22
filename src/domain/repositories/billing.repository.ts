import { CheckoutData } from '@/domain/interfaces/checkout-data.interface';
import { CheckoutResult } from '@/domain/interfaces/checkout-result.interface';

export abstract class BillingRepository {
  abstract checkout(orderData: CheckoutData): Promise<CheckoutResult>;
  abstract createPaymentIntent(items: { price: number; quantity: number }[]): Promise<{ clientSecret: string }>;
}

