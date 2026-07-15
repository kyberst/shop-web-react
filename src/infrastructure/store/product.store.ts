import { create } from 'zustand';
import { ProductState } from '@/domain/entities/product-state';

export const useProductStore = create<ProductState>((set) => ({
  products: [],
  categories: [],
  isLoading: false,

  setProducts: (products) => set({ products }),
  setCategories: (categories) => set({ categories }),
  setIsLoading: (isLoading) => set({ isLoading }),

  addProduct: (product) => set((state) => ({ 
    products: [...state.products, product] 
  })),

  updateProduct: (id, updatedFields) => set((state) => ({
    products: state.products.map((p) => (p.id === id ? { ...p, ...updatedFields } : p)),
  })),

  deleteProduct: (id) => set((state) => ({
    products: state.products.map((p) => (p.id === id ? { ...p, isActive: false } : p)),
  })),

  addCategory: (category) => set((state) => ({ 
    categories: [...state.categories, category] 
  })),

  updateCategory: (id, name) => set((state) => ({
    categories: state.categories.map((c) => (c.id === id ? { ...c, name } : c)),
  })),

  deleteCategory: (id) => set((state) => ({
    categories: state.categories.map((c) => (c.id === id ? { ...c, isActive: false } : c)),
  })),
}));
