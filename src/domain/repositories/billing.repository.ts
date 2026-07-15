export interface CheckoutItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  moq: number;
}

export interface CheckoutResult {
  clientSecret: string;
  orderId: string;
}

export interface CheckoutData {
  items: CheckoutItem[];
  currency?: string;
}

export abstract class BillingRepository {
  abstract checkout(orderData: CheckoutData): Promise<CheckoutResult>;
}
