import { createContext, useContext } from 'react';
import { AuthDependencies } from '@/shared/interfaces/dependencies/auth-dependencies.interface';
import { ProductDependencies } from '@/shared/interfaces/dependencies/product-dependencies.interface';
import { SalesDependencies } from '@/shared/interfaces/dependencies/sales-dependencies.interface';
import { AiDependencies } from '@/shared/interfaces/dependencies/ai-dependencies.interface';
import { SecurityDependencies } from '@/shared/interfaces/dependencies/security-dependencies.interface';
import { SharedDependencies } from '@/shared/interfaces/dependencies/shared-dependencies.interface';

export interface Dependencies {
  auth: AuthDependencies;
  product: ProductDependencies;
  sales: SalesDependencies;
  ai: AiDependencies;
  security: SecurityDependencies;
  shared: SharedDependencies;
}

export const DependenciesContext = createContext<Dependencies | null>(null);

export const useDependencies = (): Dependencies => {
  const context = useContext(DependenciesContext);
  if (!context) {
    throw new Error('useDependencies must be used within a DependenciesProvider');
  }
  return context;
};
