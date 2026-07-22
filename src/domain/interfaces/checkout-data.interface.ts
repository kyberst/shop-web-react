import { CheckoutItem } from './checkout-item.interface';

export interface CheckoutData {
  id?: string;
  userId: string;
  customer: string;
  customerEmail: string;
  items: CheckoutItem[];
  total: number;
  shippingAddress: string;
  currency?: string;
}
