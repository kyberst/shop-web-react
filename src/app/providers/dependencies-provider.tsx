import React, { ReactNode } from 'react';
import { DependenciesContext, Dependencies } from '@/shared/context/dependencies.context';

// Concrete infrastructure imports
import { useAuthStore } from '@/infrastructure/store/auth.store';
import { useToastStore } from '@/infrastructure/store/toast.store';
import { useCartStore } from '@/infrastructure/store/cart.store';
import { useProductStore } from '@/infrastructure/store/product.store';
import { useOrderStore } from '@/infrastructure/store/order.store';

import {
  loginUseCase,
  registerUseCase,
  forgotPasswordUseCase,
  getAdminCategoriesUseCase,
  saveCategoryUseCase,
  deleteCategoryUseCase,
  getAdminProductsUseCase,
  getProductsUseCase,
  getProductByIdUseCase,
  filterProductsUseCase,
  saveProductUseCase,
  deleteProductUseCase,
  getAdminOrdersUseCase,
  updateOrderStatusUseCase,
  checkoutUseCase,
} from '@/infrastructure/use-cases.container';

import { ApiProductRepository } from '@/infrastructure/repositories/api-product.repository';
import { findAllPermissions } from '@/infrastructure/methods/permissions/find-all';
import { sendChatMessage } from '@/infrastructure/methods/ai/chat';

const dependencies: Dependencies = {
  useAuthStore,
  useToastStore,
  useCartStore,
  useProductStore,
  useOrderStore,
  
  loginUseCase,
  registerUseCase,
  forgotPasswordUseCase,
  getCategoriesUseCase: getAdminCategoriesUseCase,
  getAdminCategoriesUseCase,
  saveCategoryUseCase,
  deleteCategoryUseCase,
  getProductsUseCase,
  getAdminProductsUseCase,
  getProductByIdUseCase,
  filterProductsUseCase,
  saveProductUseCase,
  deleteProductUseCase,
  getOrdersUseCase: getAdminOrdersUseCase,
  getAdminOrdersUseCase,
  updateOrderStatusUseCase,
  checkoutUseCase,
  
  apiProductRepository: new ApiProductRepository(),
  findAllPermissions,
  sendChatMessage,
};

interface DependenciesProviderProps {
  children: ReactNode;
}

export const DependenciesProvider = ({ children }: DependenciesProviderProps) => {
  return (
    <DependenciesContext.Provider value={dependencies}>
      {children}
    </DependenciesContext.Provider>
  );
};
