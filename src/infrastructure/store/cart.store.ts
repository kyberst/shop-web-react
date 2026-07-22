import { create } from 'zustand';
import { CartState } from '@/domain/entities/cart-state';

import { UseCartStore } from '@/shared/interfaces/store/use-cart-store.interface';

export const useCartStoreRaw = create<CartState>((set, get) => ({
  items: [],
  total: 0,
  addItem: (product, quantity) => {
    const items = get().items;
    const existing = items.find(i => i.id === product.id);
    let newItems;
    if (existing) {
      const qtyToAdd = quantity !== undefined ? quantity : 1;
      newItems = items.map(i => i.id === product.id ? { ...i, quantity: i.quantity + qtyToAdd } : i);
    } else {
      const qtyToAdd = quantity !== undefined ? quantity : (product.moq || 1);
      const finalQty = Math.max(qtyToAdd, product.moq || 1);
      newItems = [...items, { ...product, quantity: finalQty, moq: product.moq || 1 }];
    }
    set({ items: newItems, total: newItems.reduce((acc, item) => acc + item.price * item.quantity, 0) });
  },
  removeItem: (productId) => {
    const newItems = get().items.filter(i => i.id !== productId);
    set({ items: newItems, total: newItems.reduce((acc, item) => acc + item.price * item.quantity, 0) });
  },
  updateQuantity: (productId, quantity) => {
    let newItems;
    if (quantity <= 0) {
      newItems = get().items.filter(i => i.id !== productId);
    } else {
      newItems = get().items.map(i => i.id === productId ? { ...i, quantity } : i);
    }
    set({ items: newItems, total: newItems.reduce((acc, item) => acc + item.price * item.quantity, 0) });
  },
  clearCart: () => set({ items: [], total: 0 }),
  getTotal: () => get().total,
}));
export const useCartStore: UseCartStore = () => useCartStoreRaw();
