import { DomainError } from '@/domain/errors/domain.error';
import { MAX_ITEM_QUANTITY } from './cart-item.entity';

export const VALID_CATEGORIES = ['Electronics', 'Furniture', 'Kitchen', 'Stationery', 'Apparel', 'Tools', 'General', 'Machinery', 'Packaging', 'Automotive'];

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  moq?: number;
  rating?: number;
  supplierName?: string;
  supplierCountry?: string;
  isTradeAssurance?: boolean;
  isVerified?: boolean;
  isActive?: boolean;
}

export class ProductEntity implements Product {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly description: string,
    public readonly price: number,
    public readonly category: string,
    public readonly imageUrl: string,
    public readonly moq: number = 1,
    public readonly rating: number = 5,
    public readonly supplierName: string = '',
    public readonly supplierCountry: string = '',
    public readonly isTradeAssurance: boolean = false,
    public readonly isVerified: boolean = false,
    public readonly isActive: boolean = true
  ) {
    this.validate();
  }

  validate() {
    ProductEntity.validateCategory(this.category);
    ProductEntity.validateMoq(this.moq);
    if (this.price < 0) {
      throw new DomainError('Product price cannot be negative', 'INVALID_PRICE');
    }
    if (!this.name || this.name.trim() === '') {
      throw new DomainError('Product name cannot be empty', 'INVALID_NAME');
    }
  }

  static validateCategory(category: string) {
    if (!VALID_CATEGORIES.includes(category)) {
      throw new DomainError(`Invalid category: "${category}". Must be one of: ${VALID_CATEGORIES.join(', ')}`, 'INVALID_CATEGORY');
    }
  }

  static validateMoq(moq?: number) {
    if (moq !== undefined && (moq < 1 || moq > MAX_ITEM_QUANTITY)) {
      throw new DomainError(`Product MOQ must be between 1 and ${MAX_ITEM_QUANTITY}`, 'INVALID_MOQ');
    }
  }

  get isBulkOnly(): boolean {
    return this.moq >= 10;
  }
}

