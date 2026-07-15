import { User } from './user.entity';

export interface AuthState {
  user: User | null;
  token: string | null;
  setAuth: (user: User | null, token?: string | null) => void;
  logout: () => void;
}
