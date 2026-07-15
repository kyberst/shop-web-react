import { describe, it, expect } from 'vitest';
import { CartItemEntity, MAX_ITEM_QUANTITY } from '../../domain/entities/cart-item.entity';

describe('CartItemEntity', () => {
  describe('validateQuantity', () => {
    it('should not throw for a valid quantity (between MOQ and MAX)', () => {
      expect(() => CartItemEntity.validateQuantity('Test Product', 50, 10)).not.toThrow();
    });

    it('should throw for a quantity below MOQ', () => {
      expect(() => CartItemEntity.validateQuantity('Test Product', 5, 10)).toThrow('"Test Product" requires a minimum order quantity (MOQ) of 10 units');
    });

    it('should throw for a quantity above MAX_ITEM_QUANTITY', () => {
      expect(() => CartItemEntity.validateQuantity('Test Product', MAX_ITEM_QUANTITY + 1, 10)).toThrow('exceeds the maximum order limit');
    });
  });
});
