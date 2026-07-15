import { AuthUser } from '@/infrastructure/store/auth.store';

export interface IAuthRepository {
  login(email: string, password: string): Promise<AuthUser>;
  register(email: string, password: string, name: string): Promise<AuthUser>;
  logout(): Promise<void>;
  forgotPassword(email: string, newPassword?: string): Promise<void>;
}
