import { describe, it, expect, beforeEach } from 'vitest';
import { useProductStore } from '../../infrastructure/store/product.store';
import { AdminProductResponseDto as AdminProduct } from '@/application/dtos/response/products/admin-product.response.dto';
import { CategoryResponseDto as Category } from '@/application/dtos/response/categories/category.response.dto';

describe('useProductStore', () => {
  const mockProduct: AdminProduct = {
    id: '1',
    name: 'Test Product',
    price: 100,
    category: 'Electronics',
    imageUrl: 'test.jpg',
    description: 'test'
  };

  const mockCategory: Category = {
    id: 'cat1',
    name: 'Electronics'
  };

  beforeEach(() => {
    useProductStore.getState().setProducts([]);
    useProductStore.getState().setCategories([]);
    useProductStore.getState().setIsLoading(false);
  });

  it('should set products and categories', () => {
    useProductStore.getState().setProducts([mockProduct]);
    useProductStore.getState().setCategories([mockCategory]);
    
    expect(useProductStore.getState().products).toEqual([mockProduct]);
    expect(useProductStore.getState().categories).toEqual([mockCategory]);
  });

  it('should add a product', () => {
    useProductStore.getState().addProduct(mockProduct);
    expect(useProductStore.getState().products).toEqual([mockProduct]);
  });

  it('should update a product', () => {
    useProductStore.getState().addProduct(mockProduct);
    useProductStore.getState().updateProduct(mockProduct.id, { price: 200 });
    
    expect(useProductStore.getState().products[0].price).toBe(200);
  });

  it('should deactivate a product on delete', () => {
    useProductStore.getState().addProduct(mockProduct);
    useProductStore.getState().deleteProduct(mockProduct.id);
    
    expect(useProductStore.getState().products[0].isActive).toBe(false);
  });

  it('should add a category', () => {
    useProductStore.getState().addCategory(mockCategory);
    expect(useProductStore.getState().categories).toEqual([mockCategory]);
  });

  it('should update a category', () => {
    useProductStore.getState().addCategory(mockCategory);
    useProductStore.getState().updateCategory(mockCategory.id, 'New Electronics');
    
    expect(useProductStore.getState().categories[0].name).toBe('New Electronics');
  });

  it('should deactivate a category on delete', () => {
    useProductStore.getState().addCategory(mockCategory);
    useProductStore.getState().deleteCategory(mockCategory.id);
    
    expect(useProductStore.getState().categories[0].isActive).toBe(false);
  });
});
