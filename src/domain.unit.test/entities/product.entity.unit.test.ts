import { describe, it, expect, beforeEach } from 'vitest';
import { ProductEntity } from '@/domain/entities/product.entity';
import { AppError } from '@/shared/errors/app-error';
import { CategoryValueObject } from '@/domain/value-objects/category.vo';

describe('ProductEntity', () => {
  beforeEach(() => {
    CategoryValueObject.setValidCategories(['Electronics', 'Furniture']);
  });

  describe('validateCategory', () => {
    it('should not throw for a valid category', () => {
      expect(() => ProductEntity.validateCategory('Electronics')).not.toThrow();
    });

    it('should throw for an invalid category', () => {
      expect(() => ProductEntity.validateCategory('Invalid')).toThrow('Invalid category');
    });
  });

  describe('validateMoq', () => {
    it('should not throw for a valid MOQ', () => {
      expect(() => ProductEntity.validateMoq(10)).not.toThrow();
    });

    it('should throw for an invalid MOQ', () => {
      expect(() => ProductEntity.validateMoq(0)).toThrow('Product MOQ');
    });
  });
});
