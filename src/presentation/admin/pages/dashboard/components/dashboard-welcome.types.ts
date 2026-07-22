import { AuthUser } from '@/shared/types/auth.types';

export interface DashboardWelcomeProps {
  user: AuthUser | null;
  t: (key: string) => string;
}
