import { AuthRepository } from '@/domain/repositories/auth.repository';
import { Session } from '@/domain/entities/session.entity';
import { login } from '@/infrastructure/methods/auth/login';
import { register } from '@/infrastructure/methods/auth/register';
import { logout } from '@/infrastructure/methods/auth/logout';
import { forgotPassword } from '@/infrastructure/methods/auth/forgot-password';
import { AuthMapper } from '../mappers/auth.mapper';

/**
 * Implementation of the Auth Repository using modular API functions
 */
export class ApiAuthRepository implements AuthRepository {
  async login(email: string, password: string): Promise<Session> {
    const dto = await login(email, password);
    return AuthMapper.toDomain(dto);
  }

  async register(email: string, password: string, name: string): Promise<Session> {
    const dto = await register(email, password, name);
    return AuthMapper.toDomain(dto);
  }

  async logout(): Promise<void> {
    await logout();
  }

  async forgotPassword(email: string, newPassword?: string): Promise<void> {
    await forgotPassword(email, newPassword);
  }
}
