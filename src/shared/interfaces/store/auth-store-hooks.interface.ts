import { AuthUserResponseDto as User } from '@/application/dtos/response/auth/auth-user.response.dto';

export interface AuthActions {
  setUser(user: User | null): void;
  setToken(token: string | null): void;
  logout(): void;
}

export interface AuthStoreHooks {
  useUser(): User | null;
  useToken(): string | null;
  useIsAuthenticated(): boolean;
  useActions(): AuthActions;
}
