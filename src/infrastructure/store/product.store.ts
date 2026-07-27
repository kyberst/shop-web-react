import { create } from 'zustand';
import { ProductState } from '@/domain/entities/product-state';
import { ProductStoreHooks, ProductActions } from '@/shared/interfaces/store/product-store-hooks.interface';
import { eventBus } from '@/shared/core/cqrs/event';
import { ProductSavedEvent, ProductDeletedEvent } from '@/domain/events/product.events';
import { CategorySavedEvent } from '@/domain/events/category-saved.event';
import { CategoryDeletedEvent } from '@/domain/events/category-deleted.event';

export const useProductStoreRaw = create<ProductState>((set) => ({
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

  updateCategory: (id, updatedFields) => set((state) => ({
    categories: state.categories.map((c) => (c.id === id ? { ...c, ...updatedFields } : c)),
  })),

  deleteCategory: (id) => set((state) => ({
    categories: state.categories.map((c) => (c.id === id ? { ...c, isActive: false } : c)),
  })),
}));

// Reactive listeners
eventBus.subscribe('PRODUCT_SAVED', (event: ProductSavedEvent) => {
  const product = event.payload;
  const state = useProductStoreRaw.getState();
  const exists = state.products.some(p => p.id === product.id);
  if (exists) {
    state.updateProduct(product.id, product);
  } else {
    state.addProduct(product);
  }
});

eventBus.subscribe('PRODUCT_DELETED', (event: ProductDeletedEvent) => {
  useProductStoreRaw.getState().deleteProduct(event.payload.id);
});

eventBus.subscribe('CATEGORY_SAVED', (event: CategorySavedEvent) => {
  const category = event.payload;
  const state = useProductStoreRaw.getState();
  const exists = state.categories.some(c => c.id === category.id);
  
  if (exists) {
    const oldCategory = state.categories.find(c => c.id === category.id);
    if (oldCategory && oldCategory.name !== category.name) {
      // Category name changed, update products that use this category
      state.products.forEach(p => {
        if (p.category === oldCategory.name) {
          state.updateProduct(p.id, { category: category.name });
        }
      });
    }
    state.updateCategory(category.id, category);
  } else {
    state.addCategory(category);
  }
});

eventBus.subscribe('CATEGORY_DELETED', (event: CategoryDeletedEvent) => {
  useProductStoreRaw.getState().deleteCategory(event.payload.id);
});


const stableActions: ProductActions = {

      setProducts: useProductStoreRaw.getState().setProducts,
      setCategories: useProductStoreRaw.getState().setCategories,
      setIsLoading: useProductStoreRaw.getState().setIsLoading,
      addProduct: useProductStoreRaw.getState().addProduct,
      updateProduct: useProductStoreRaw.getState().updateProduct,
      deleteProduct: useProductStoreRaw.getState().deleteProduct,
      fetchProducts: async (useCase, options) => {
        useProductStoreRaw.getState().setIsLoading(true);
        try {
          const response = await useCase.execute(options);
          const page = options?.page ?? 1;
          if (page === 1) {
            useProductStoreRaw.getState().setProducts(response.items);
          } else {
            const currentProducts = useProductStoreRaw.getState().products;
            const newProducts = response.items.filter(item => !currentProducts.some(p => p.id === item.id));
            useProductStoreRaw.getState().setProducts([...currentProducts, ...newProducts]);
          }
          return response;
        } finally {
          useProductStoreRaw.getState().setIsLoading(false);
        }
      },
      fetchAdminProducts: async (useCase, options) => {
        useProductStoreRaw.getState().setIsLoading(true);
        try {
          const response = await useCase.execute(options);
          useProductStoreRaw.getState().setProducts(response.items);
          return response;
        } finally {
          useProductStoreRaw.getState().setIsLoading(false);
        }
      },
      fetchCategories: async (useCase) => {
        useProductStoreRaw.getState().setIsLoading(true);
        try {
          const response = await useCase.execute();
          useProductStoreRaw.getState().setCategories(response);
          return response;
        } finally {
          useProductStoreRaw.getState().setIsLoading(false);
        }
      },
    
};

export const productStoreHooks: ProductStoreHooks = {
  useProducts: () => useProductStoreRaw((state) => state.products),
  useCategories: () => useProductStoreRaw((state) => state.categories),
  useIsLoading: () => useProductStoreRaw((state) => state.isLoading),
  useActions: (): ProductActions => stableActions
};
