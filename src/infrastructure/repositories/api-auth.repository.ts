import { AuthRepository } from '@/domain/repositories/auth.repository';
import { Session } from '@/domain/entities/session.entity';
import { AuthMapper, ApiAuthUser } from '@/infrastructure/mappers/auth.mapper';
import { IHttpClient } from '@/shared/interfaces/core/http-client.interface';

export interface ApiAuthResponse {
  user: ApiAuthUser;
  token: string;
}

/**
 * Implementation of the Auth Repository
 */
export class ApiAuthRepository implements AuthRepository {
  constructor(private httpClient: IHttpClient) {}

  async login(email: string, password: string): Promise<Session> {
    const payload = { email, password };
    const data = await this.httpClient.post<ApiAuthResponse>('/api/auth/login', payload);
    return AuthMapper.toDomain(data.user, data.token);
  }

  async register(email: string, password: string, name: string): Promise<Session> {
    const payload = { email, password, name };
    const data = await this.httpClient.post<ApiAuthResponse>('/api/auth/register', payload);
    return AuthMapper.toDomain(data.user, data.token);
  }

  async logout(): Promise<void> {
    // Client-side only logout
  }

  async forgotPassword(email: string, newPassword?: string): Promise<void> {
    const payload = { email, newPassword };
    await this.httpClient.post<void>('/api/auth/forgot-password', payload);
  }
}
