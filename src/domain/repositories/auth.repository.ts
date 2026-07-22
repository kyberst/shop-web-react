import { Session } from '@/domain/entities/session.entity';

export abstract class AuthRepository {
  abstract login(email: string, password: string): Promise<Session>;
  abstract register(email: string, password: string, name: string): Promise<Session>;
  abstract logout(): Promise<void>;
  abstract forgotPassword(email: string, newPassword?: string): Promise<void>;
}
