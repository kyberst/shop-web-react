import { DomainError } from '@/domain/errors/domain.error';

export const MAX_ITEM_QUANTITY = 10000;

export interface CartItem {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  moq: number;
  quantity: number;
}

export class CartItemEntity implements CartItem {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly description: string,
    public readonly price: number,
    public readonly imageUrl: string,
    public readonly category: string,
    public readonly moq: number,
    public readonly quantity: number
  ) {
    this.validate();
  }

  validate() {
    CartItemEntity.validateQuantity(this.name, this.quantity, this.moq);
  }

  static validateQuantity(name: string, quantity: number, moq: number) {
    if (quantity < moq) {
      throw new DomainError(`"${name}" requires a minimum order quantity (MOQ) of ${moq} units. Currently requested: ${quantity}.`, 'BELOW_MOQ_LIMIT');
    }
    if (quantity > MAX_ITEM_QUANTITY) {
      throw new DomainError(`"${name}" exceeds the maximum order limit of ${MAX_ITEM_QUANTITY} units per item.`, 'EXCEEDS_MAX_QTY');
    }
  }

  get total(): number {
    return this.price * this.quantity;
  }
}

