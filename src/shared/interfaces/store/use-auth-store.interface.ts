import { AuthState } from '@/domain/entities/auth-state';

export interface UseAuthStore {
  (): AuthState;
  <U>(selector: (state: AuthState) => U): U;
}
