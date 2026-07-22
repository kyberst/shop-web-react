import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from '@/app/router/router-instance';
import { ToastContainer } from '@/presentation/shared/organisms/toast/index';
import { GlobalErrorBoundary } from '@/presentation/shared/components/error-boundary/error-boundary.component';
import { PermissionsProvider } from '@/presentation/shared/providers/permissions.provider';
import { DependenciesProvider } from '@/app/providers/dependencies-provider';

/**
 * Root component of the application
 */
export const AppComponent = () => {
  return (
    <GlobalErrorBoundary>
      <DependenciesProvider>
        <PermissionsProvider>
          <RouterProvider router={router} />
          <ToastContainer />
        </PermissionsProvider>
      </DependenciesProvider>
    </GlobalErrorBoundary>
  );
};
