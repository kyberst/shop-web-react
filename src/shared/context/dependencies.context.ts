import { createContext, useContext } from 'react';

export interface Dependencies {
  useAuthStore: any;
  useToastStore: any;
  useCartStore: any;
  useProductStore: any;
  useOrderStore: any;
  
  loginUseCase: any;
  registerUseCase: any;
  forgotPasswordUseCase: any;
  getCategoriesUseCase: any;
  getAdminCategoriesUseCase: any;
  saveCategoryUseCase: any;
  deleteCategoryUseCase: any;
  getProductsUseCase: any;
  getAdminProductsUseCase: any;
  getProductByIdUseCase: any;
  filterProductsUseCase: any;
  saveProductUseCase: any;
  deleteProductUseCase: any;
  getOrdersUseCase: any;
  getAdminOrdersUseCase: any;
  updateOrderStatusUseCase: any;
  checkoutUseCase: any;
  
  apiProductRepository: any;
  findAllPermissions: any;
  sendChatMessage: any;
}

export const DependenciesContext = createContext<Dependencies | null>(null);

export const useDependencies = (): Dependencies => {
  const context = useContext(DependenciesContext);
  if (!context) {
    throw new Error('useDependencies must be used within a DependenciesProvider');
  }
  return context;
};
