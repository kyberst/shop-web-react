import { describe, it, expect, beforeEach } from 'vitest';
import { useProductStoreRaw } from '@/infrastructure/store/product.store';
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
    useProductStoreRaw.getState().setProducts([]);
    useProductStoreRaw.getState().setCategories([]);
    useProductStoreRaw.getState().setIsLoading(false);
  });

  it('should set products and categories', () => {
    useProductStoreRaw.getState().setProducts([mockProduct]);
    useProductStoreRaw.getState().setCategories([mockCategory]);
    
    expect(useProductStoreRaw.getState().products).toEqual([mockProduct]);
    expect(useProductStoreRaw.getState().categories).toEqual([mockCategory]);
  });

  it('should add a product', () => {
    useProductStoreRaw.getState().addProduct(mockProduct);
    expect(useProductStoreRaw.getState().products).toEqual([mockProduct]);
  });

  it('should update a product', () => {
    useProductStoreRaw.getState().addProduct(mockProduct);
    useProductStoreRaw.getState().updateProduct(mockProduct.id, { price: 200 });
    
    expect(useProductStoreRaw.getState().products[0].price).toBe(200);
  });

  it('should deactivate a product on delete', () => {
    useProductStoreRaw.getState().addProduct(mockProduct);
    useProductStoreRaw.getState().deleteProduct(mockProduct.id);
    
    expect(useProductStoreRaw.getState().products[0].isActive).toBe(false);
  });

  it('should add a category', () => {
    useProductStoreRaw.getState().addCategory(mockCategory);
    expect(useProductStoreRaw.getState().categories).toEqual([mockCategory]);
  });

  it('should update a category', () => {
    useProductStoreRaw.getState().addCategory(mockCategory);
    useProductStoreRaw.getState().updateCategory(mockCategory.id, { name: 'New Electronics' });
    
    expect(useProductStoreRaw.getState().categories[0].name).toBe('New Electronics');
  });

  it('should deactivate a category on delete', () => {
    useProductStoreRaw.getState().addCategory(mockCategory);
    useProductStoreRaw.getState().deleteCategory(mockCategory.id);
    
    expect(useProductStoreRaw.getState().categories[0].isActive).toBe(false);
  });
});
