import { useCallback, useMemo } from 'react';
import { useDependencies } from '@/shared/context/dependencies.context';
import { useLocation } from 'react-router-dom';
import { usePermissionsContext } from '@/presentation/shared/providers/permissions.provider';
import { UserRole } from '@/domain/enums/user-role.enum';
import { MenuName } from '@/shared/constants/menu.constants';

export const usePermissions = () => {
  const { auth } = useDependencies();
  const { useAuthStore } = auth;
  const user = useAuthStore(state => state.user);
  const { permissions } = usePermissionsContext();

  const role = user?.role || UserRole.USER;
  const location = useLocation();

  // Helper to resolve current menu name
  const getMenuName = useCallback((pathname: string): MenuName => {
    if (pathname.includes('/products')) return MenuName.PRODUCTS;
    if (pathname.includes('/categories')) return MenuName.CATEGORIES;
    if (pathname.includes('/orders')) return MenuName.ORDERS;
    if (pathname.includes('/users')) return MenuName.USERS;
    if (pathname.includes('/ai-assistant')) return MenuName.AI_ASSISTANT;
    return MenuName.DASHBOARD;
  }, []);

  const currentMenu = useMemo(() => getMenuName(location.pathname), [getMenuName, location.pathname]);

  const getPerm = useCallback((permType: 'view' | 'edit' | 'delete', menu?: string) => {
    // 1. Admin always has full absolute unrestricted permissions (cannot be locked out)
    if (role === UserRole.ADMIN) return true;

    const activeMenu = menu || currentMenu;

    // 2. Customers (role: 'user') are strictly restricted to view orders ONLY
    if (role === UserRole.USER) {
      return activeMenu === MenuName.ORDERS && permType === 'view';
    }

    const rolePermissions = permissions[role as keyof typeof permissions];
    if (!rolePermissions) return false;
    const menuPerms = rolePermissions[activeMenu as keyof typeof rolePermissions] as Record<'view' | 'edit' | 'delete', boolean> | undefined;
    if (!menuPerms) return false;
    return !!menuPerms[permType];
  }, [role, currentMenu, permissions]);

  const canCreate = useCallback((menu?: string) => getPerm('edit', menu), [getPerm]);
  const canEdit = useCallback((menu?: string) => getPerm('edit', menu), [getPerm]);
  const canDelete = useCallback((menu?: string) => getPerm('delete', menu), [getPerm]);
  const canChat = useCallback(() => {
    const perm = getPerm('view', MenuName.AI_ASSISTANT);
    return role === UserRole.ADMIN || perm;
  }, [getPerm, role]);
  const isReadOnly = useCallback((menu?: string) => !getPerm('edit', menu), [getPerm]);

  return { canCreate, canEdit, canDelete, canChat, isReadOnly };
};

