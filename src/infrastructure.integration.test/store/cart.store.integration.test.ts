import { describe, it, expect, beforeEach } from 'vitest';
import { useCartStoreRaw } from '@/infrastructure/store/cart.store';
import { ProductResponseDto as Product } from '@/application/dtos/response/products/product.response.dto';

describe('useCartStore', () => {
  const mockProduct: Product = {
    id: '1',
    name: 'Test Product',
    description: 'A test product',
    price: 100,
    category: 'Electronics',
    imageUrl: 'test.jpg',
    moq: 2,
  };

  beforeEach(() => {
    useCartStoreRaw.getState().clearCart();
  });

  it('should initialize with an empty cart', () => {
    expect(useCartStoreRaw.getState().items).toEqual([]);
  });

  it('should add a product to the cart with default MOQ', () => {
    useCartStoreRaw.getState().addItem(mockProduct);
    
    const items = useCartStoreRaw.getState().items;
    expect(items.length).toBe(1);
    expect(items[0].id).toBe(mockProduct.id);
    expect(items[0].quantity).toBe(2); // MOQ is 2
  });

  it('should increase quantity if product already in cart', () => {
    useCartStoreRaw.getState().addItem(mockProduct); // qty 2
    useCartStoreRaw.getState().addItem(mockProduct, 3); // add 3 more
    
    const items = useCartStoreRaw.getState().items;
    expect(items.length).toBe(1);
    expect(items[0].quantity).toBe(5);
  });

  it('should remove an item from the cart', () => {
    useCartStoreRaw.getState().addItem(mockProduct);
    expect(useCartStoreRaw.getState().items.length).toBe(1);
    
    useCartStoreRaw.getState().removeItem(mockProduct.id);
    expect(useCartStoreRaw.getState().items.length).toBe(0);
  });

  it('should update quantity of an item', () => {
    useCartStoreRaw.getState().addItem(mockProduct);
    useCartStoreRaw.getState().updateQuantity(mockProduct.id, 5);
    
    const items = useCartStoreRaw.getState().items;
    expect(items[0].quantity).toBe(5);
  });

  it('should remove item if quantity is set to 0', () => {
    useCartStoreRaw.getState().addItem(mockProduct);
    useCartStoreRaw.getState().updateQuantity(mockProduct.id, 0);
    
    expect(useCartStoreRaw.getState().items.length).toBe(0);
  });

  it('should calculate the total price correctly', () => {
    const product2: Product = { ...mockProduct, id: '2', price: 50, moq: 1 };
    
    useCartStoreRaw.getState().addItem(mockProduct); // price 100 * 2 = 200
    useCartStoreRaw.getState().addItem(product2); // price 50 * 1 = 50
    
    expect(useCartStoreRaw.getState().getTotal()).toBe(250);
  });
});
