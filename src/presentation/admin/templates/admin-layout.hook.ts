import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Package, Tags, ShoppingCart, Sparkles, UserCog } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { usePermissionsContext } from '@/presentation/shared/providers/permissions.provider';
import { useDependencies } from '@/shared/context/dependencies.context';
import { UserRole } from '@/domain/enums/user-role.enum';
import { MenuName } from '@/shared/constants/menu.constants';

/**
 * Hook to manage the Admin Layout logic
 */
export const useAdminLayout = () => {
  const { auth } = useDependencies();
  const { authStore } = auth;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const user = authStore.useUser();
  const { logout } = authStore.useActions();
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const { permissions } = usePermissionsContext();

  const baseNavItems = [
    { name: t('admin.nav.dashboard'), path: '/admin', icon: React.createElement(LayoutDashboard, { size: 20 }), key: MenuName.DASHBOARD },
    { name: t('admin.nav.products'), path: '/admin/products', icon: React.createElement(Package, { size: 20 }), key: MenuName.PRODUCTS },
    { name: t('admin.nav.categories'), path: '/admin/categories', icon: React.createElement(Tags, { size: 20 }), key: MenuName.CATEGORIES },
    { name: t('admin.nav.orders'), path: '/admin/orders', icon: React.createElement(ShoppingCart, { size: 20 }), key: MenuName.ORDERS },
    { name: t('admin.nav.aiAssistant', { defaultValue: 'AI Assistant' }), path: '/admin/ai-assistant', icon: React.createElement(Sparkles, { size: 20 }), key: MenuName.AI_ASSISTANT },
    { name: t('admin.nav.users', { defaultValue: 'Users & Roles' }), path: '/admin/users', icon: React.createElement(UserCog, { size: 20 }), key: MenuName.USERS },
  ];

  const navItems = baseNavItems.filter(item => {
    const role = user?.role || UserRole.USER;
    if (role === UserRole.ADMIN) return true;
    
    // Customer restriction: only orders
    if (role === UserRole.USER) {
      return item.key === MenuName.ORDERS;
    }

    // Role specific (e.g. Sales)
    const rolePerms = permissions[role];
    if (!rolePerms) return false;
    
    const menuPerm = rolePerms[item.key as MenuName];
    return menuPerm?.view === true;
  });

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return {
    mobileMenuOpen,
    setMobileMenuOpen,
    sidebarCollapsed,
    setSidebarCollapsed,
    user,
    t,
    navItems,
    activePath: location.pathname,
    handleLogout,
  };
};
