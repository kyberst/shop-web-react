import { TFunction } from 'i18next';
import { AuthUser } from '@/shared/types/auth.types';

export interface AdminLayoutViewProps {
  children: React.ReactNode;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
  user: AuthUser | null;
  t: TFunction;
  navItems: any[];
  activePath: string;
  handleLogout: () => void;
}
