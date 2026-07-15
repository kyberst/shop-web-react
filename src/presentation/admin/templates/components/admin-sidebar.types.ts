import { AuthUserResponseDto as AuthUser } from '@/application/dtos/response/auth/auth-user.response.dto';

export interface NavItem {
  name: string;
  path: string;
  icon: React.ReactNode;
}

export interface AdminSidebarProps {
  user: AuthUser | null;
  navItems: NavItem[];
  activePath: string;
  onLogout: () => void;
  t: (key: string, options?: Record<string, string | number | boolean>) => string;
  isCollapsed: boolean;
  onToggle: () => void;
}
