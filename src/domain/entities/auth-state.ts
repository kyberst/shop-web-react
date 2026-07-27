import { AuthUserResponseDto } from '@/application/dtos/response/auth/auth-user.response.dto';

export interface AuthState {
  user: AuthUserResponseDto | null;
  token: string | null;
  setAuth: (user: AuthUserResponseDto | null, token?: string | null) => void;
  logout: () => void;
}
