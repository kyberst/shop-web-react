import { DomainError } from '../errors/domain.error';
import { OrderStatus } from '@/shared/enums/orders/order-status.enum';

export const MAX_TOTAL_AMOUNT = 100000;

export interface OrderItem {
  id?: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl?: string;
}

export interface Order {
  id: string;
  customer: string;
  customerEmail: string;
  date: string;
  total: number;
  status: OrderStatus;
  items: OrderItem[];
  userId?: string;
}

export class OrderEntity implements Order {
  constructor(
    public readonly id: string,
    public readonly customer: string,
    public readonly customerEmail: string,
    public readonly date: string,
    public readonly total: number,
    public readonly status: OrderStatus,
    public readonly items: OrderItem[],
    public readonly userId?: string
  ) {
    this.validate();
  }

  validate() {
    OrderEntity.validateTotal(this.total);
    if (!this.customer || !this.customerEmail) {
      throw new DomainError('Customer info (name and email) is required.', 'INVALID_CUSTOMER_INFO');
    }
    if (!this.items || this.items.length === 0) {
      throw new DomainError('An order must contain at least one item.', 'EMPTY_ORDER_ITEMS');
    }
  }

  static validateTotal(total: number) {
    if (total > MAX_TOTAL_AMOUNT) {
      throw new DomainError(`Order total of ${total} exceeds the maximum wholesale purchase limit of ${MAX_TOTAL_AMOUNT} per transaction.`, 'EXCEEDS_MAX_TOTAL');
    }
  }

  get calculatedTotal(): number {
    return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }
}

