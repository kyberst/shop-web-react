import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/infrastructure/store/auth.store';

interface RoleGuardProps {
  children: React.ReactNode;
  allowedRoles: string[];
}

export const RoleGuard: React.FC<RoleGuardProps> = ({ children, allowedRoles }) => {
  const { user } = useAuthStore();
  const location = useLocation();

  if (!user || !user.role || !allowedRoles.includes(user.role)) {
    // If user is not authorized, redirect to home or some other page
    return <Navigate to="/" replace />;
  }

  if (user.role === 'sales') {
    let salesMenus = ['/admin', '/admin/products', '/admin/categories', '/admin/orders', '/admin/ai-assistant'];
    try {
      const stored = localStorage.getItem('sales_allowed_menus');
      if (stored) {
        salesMenus = JSON.parse(stored);
      }
    } catch (_) {}

    const currentPath = location.pathname;

    const isAllowed = salesMenus.some(menuPath => {
      if (menuPath === '/admin') {
        return currentPath === '/admin';
      }
      return currentPath === menuPath || currentPath.startsWith(menuPath + '/');
    });

    if (!isAllowed) {
      const fallbackPath = salesMenus[0] || '/';
      return <Navigate to={fallbackPath} replace />;
    }
  }

  return <>{children}</>;
};
