import { AuthUserResponseDto as AuthUser } from '@/application/dtos/response/auth/auth-user.response.dto';

export interface DashboardWelcomeProps {
  user: AuthUser | null;
  t: (key: string) => string;
}
