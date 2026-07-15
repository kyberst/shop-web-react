import { describe, it, expect, beforeEach } from 'vitest';
import { useCartStore } from '../../infrastructure/store/cart.store';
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
    useCartStore.getState().clearCart();
  });

  it('should initialize with an empty cart', () => {
    expect(useCartStore.getState().items).toEqual([]);
  });

  it('should add a product to the cart with default MOQ', () => {
    useCartStore.getState().addItem(mockProduct);
    
    const items = useCartStore.getState().items;
    expect(items.length).toBe(1);
    expect(items[0].id).toBe(mockProduct.id);
    expect(items[0].quantity).toBe(2); // MOQ is 2
  });

  it('should increase quantity if product already in cart', () => {
    useCartStore.getState().addItem(mockProduct); // qty 2
    useCartStore.getState().addItem(mockProduct, 3); // add 3 more
    
    const items = useCartStore.getState().items;
    expect(items.length).toBe(1);
    expect(items[0].quantity).toBe(5);
  });

  it('should remove an item from the cart', () => {
    useCartStore.getState().addItem(mockProduct);
    expect(useCartStore.getState().items.length).toBe(1);
    
    useCartStore.getState().removeItem(mockProduct.id);
    expect(useCartStore.getState().items.length).toBe(0);
  });

  it('should update quantity of an item', () => {
    useCartStore.getState().addItem(mockProduct);
    useCartStore.getState().updateQuantity(mockProduct.id, 5);
    
    const items = useCartStore.getState().items;
    expect(items[0].quantity).toBe(5);
  });

  it('should remove item if quantity is set to 0', () => {
    useCartStore.getState().addItem(mockProduct);
    useCartStore.getState().updateQuantity(mockProduct.id, 0);
    
    expect(useCartStore.getState().items.length).toBe(0);
  });

  it('should calculate the total price correctly', () => {
    const product2: Product = { ...mockProduct, id: '2', price: 50, moq: 1 };
    
    useCartStore.getState().addItem(mockProduct); // price 100 * 2 = 200
    useCartStore.getState().addItem(product2); // price 50 * 1 = 50
    
    expect(useCartStore.getState().getTotal()).toBe(250);
  });
});
