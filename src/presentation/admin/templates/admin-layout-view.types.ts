import { AuthUserResponseDto as AuthUser } from '@/application/dtos/response/auth/auth-user.response.dto';

export interface AdminLayoutViewProps {
  children: React.ReactNode;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
  user: AuthUser | null;
  t: any;
  navItems: any[];
  activePath: string;
  handleLogout: () => void;
}
