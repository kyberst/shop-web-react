import React, { ReactNode } from 'react';
import { DependenciesContext, Dependencies } from '@/shared/context/dependencies.context';

import { authDependencies } from '@/infrastructure/modules/auth.dependencies';
import { productDependencies } from '@/infrastructure/modules/product.dependencies';
import { salesDependencies } from '@/infrastructure/modules/sales.dependencies';
import { aiDependencies } from '@/infrastructure/modules/ai.dependencies';
import { securityDependencies } from '@/infrastructure/modules/security.dependencies';
import { sharedDependencies } from '@/infrastructure/modules/shared.dependencies';

const dependencies: Dependencies = {
  auth: authDependencies,
  product: productDependencies,
  sales: salesDependencies,
  ai: aiDependencies,
  security: securityDependencies,
  shared: sharedDependencies,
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
