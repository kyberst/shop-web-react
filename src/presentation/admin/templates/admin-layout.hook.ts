import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Package, Tags, ShoppingCart, Sparkles, UserCog } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { usePermissionsContext } from '@/presentation/shared/providers/permissions.provider';
import { useDependencies } from '@/shared/context/dependencies.context';

/**
 * Hook to manage the Admin Layout logic
 */
export const useAdminLayout = () => {
  const { useAuthStore } = useDependencies();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { user, logout } = useAuthStore();
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const { permissions } = usePermissionsContext();

  const baseNavItems = [
    { name: t('admin.nav.dashboard'), path: '/admin', icon: React.createElement(LayoutDashboard, { size: 20 }), key: 'dashboard' },
    { name: t('admin.nav.products'), path: '/admin/products', icon: React.createElement(Package, { size: 20 }), key: 'products' },
    { name: t('admin.nav.categories'), path: '/admin/categories', icon: React.createElement(Tags, { size: 20 }), key: 'categories' },
    { name: t('admin.nav.orders'), path: '/admin/orders', icon: React.createElement(ShoppingCart, { size: 20 }), key: 'orders' },
    { name: t('admin.nav.aiAssistant', { defaultValue: 'AI Assistant' }), path: '/admin/ai-assistant', icon: React.createElement(Sparkles, { size: 20 }), key: 'ai-assistant' },
    { name: t('admin.nav.users', { defaultValue: 'Users & Roles' }), path: '/admin/users', icon: React.createElement(UserCog, { size: 20 }), key: 'users' },
  ];

  const navItems = baseNavItems.filter(item => {
    const role = user?.role || 'user';
    if (role === 'admin') return true;
    
    // Customer restriction: only orders
    if (role === 'user') {
      return item.key === 'orders';
    }

    // Role specific (e.g. Sales)
    const rolePerms = permissions[role];
    if (!rolePerms) return false;
    
    const menuPerm = rolePerms[item.key];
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
