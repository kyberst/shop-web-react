import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useDependencies } from '@/shared/context/dependencies.context';
import { UserRole } from '@/domain/enums/user-role.enum';

interface AuthGuardProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
}

export const AuthGuard: React.FC<AuthGuardProps> = ({ children, requireAdmin = false }) => {
  const { auth } = useDependencies();
  const user = auth.authStore.useUser();
  const location = useLocation();

  if (!user) {
    return <Navigate to={`/login?redirect=${encodeURIComponent(location.pathname)}`} replace />;
  }

  if (requireAdmin && user?.role !== UserRole.ADMIN) {
    console.log('[AuthGuard] Redirecting to home. User role:', user?.role);
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};
