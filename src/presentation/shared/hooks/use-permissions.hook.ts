import { useDependencies } from '@/shared/context/dependencies.context';
import { useLocation } from 'react-router-dom';
import { usePermissionsContext } from '../providers/permissions.provider';

export const usePermissions = () => {
  const { useAuthStore } = useDependencies();
  const { user } = useAuthStore();
  const { permissions } = usePermissionsContext();

  const role = user?.role || 'user';
  const location = useLocation();

  // Helper to resolve current menu name
  const getMenuName = (pathname: string): string => {
    if (pathname.includes('/products')) return 'products';
    if (pathname.includes('/categories')) return 'categories';
    if (pathname.includes('/orders')) return 'orders';
    if (pathname.includes('/users')) return 'users';
    if (pathname.includes('/ai-assistant')) return 'ai-assistant';
    return 'dashboard';
  };

  const currentMenu = getMenuName(location.pathname);

  const getPerm = (permType: 'view' | 'edit' | 'delete', menu?: string) => {
    // 1. Admin always has full absolute unrestricted permissions (cannot be locked out)
    if (role === 'admin') return true;

    const activeMenu = menu || currentMenu;

    // 2. Customers (role: 'user') are strictly restricted to view orders ONLY, regardless of local storage tampering
    if (role === 'user') {
      return activeMenu === 'orders' && permType === 'view';
    }

    const rolePermissions = permissions[role as keyof typeof permissions];
    if (!rolePermissions) return false;
    const menuPerms = rolePermissions[activeMenu as keyof typeof rolePermissions];
    if (!menuPerms) return false;
    return !!(menuPerms as any)[permType];
  };

  const canCreate = (menu?: string) => getPerm('edit', menu);
  const canEdit = (menu?: string) => getPerm('edit', menu);
  const canDelete = (menu?: string) => getPerm('delete', menu);
  const canChat = () => {
    const perm = getPerm('view', 'ai-assistant');
    return role === 'admin' || perm;
  };
  const isReadOnly = (menu?: string) => !getPerm('edit', menu);

  return { canCreate, canEdit, canDelete, canChat, isReadOnly };
};

