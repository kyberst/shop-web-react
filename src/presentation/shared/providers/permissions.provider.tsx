import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useDependencies } from '@/shared/context/dependencies.context';
import { RolePermissionResponseDto } from '@/application/dtos/response/permissions/role-permission.response.dto';
import { errorLogger } from '@/shared/errors/error-logger';

interface Permission {
  view: boolean;
  edit: boolean;
  delete: boolean;
}

type PermissionsMap = Record<string, Record<string, Permission>>;

interface PermissionsContextType {
  permissions: PermissionsMap;
  isLoading: boolean;
  refresh: () => Promise<void>;
}

const PermissionsContext = createContext<PermissionsContextType | undefined>(undefined);

export const PermissionsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { auth, security } = useDependencies();
  const { useAuthStore } = auth;
  const { findAllPermissionsUseCase } = security;
  const { token } = useAuthStore();
  const [permissions, setPermissions] = useState<PermissionsMap>({});
  const [isLoading, setIsLoading] = useState(true);

  const fetchPermissions = useCallback(async () => {
    if (!token) {
      setIsLoading(false);
      return;
    }
    try {
      const data = await findAllPermissionsUseCase.execute();
      const nested: PermissionsMap = {};
      data.forEach((p: RolePermissionResponseDto) => {
        if (!nested[p.role]) nested[p.role] = {};
        nested[p.role][p.menuKey] = {
          view: p.canView,
          edit: p.canEdit,
          delete: p.canDelete
        };
      });
      setPermissions(nested);
    } catch (err) {
      errorLogger.log(err instanceof Error ? err : new Error(String(err)), 'PermissionsProvider.fetchPermissions');
    } finally {
      setIsLoading(false);
    }
  }, [token, findAllPermissionsUseCase]);


  useEffect(() => {
    fetchPermissions();
  }, [fetchPermissions]);

  return (
    <PermissionsContext.Provider value={{ permissions, isLoading, refresh: fetchPermissions }}>
      {children}
    </PermissionsContext.Provider>
  );
};

export const usePermissionsContext = () => {
  const context = useContext(PermissionsContext);
  if (context === undefined) {
    throw new Error('usePermissionsContext must be used within a PermissionsProvider');
  }
  return context;
};
