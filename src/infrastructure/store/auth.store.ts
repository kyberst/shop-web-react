import { create } from 'zustand';
import { AuthState } from '@/domain/entities/auth-state';
import { UserEntity } from '@/domain/entities/user.entity';
import { localStorageService } from '@/infrastructure/services/storage/local-storage.service';

import { UseAuthStore } from '@/shared/interfaces/store/use-auth-store.interface';

export const useAuthStoreRaw = create<AuthState>((set) => ({
  user: localStorageService.getItem<UserEntity>('user'),
  token: localStorageService.getItem<string>('auth_token'),
  setAuth: (user, token) => {
    console.log('[AuthStore] setAuth user:', user);
    if (user) {
      localStorageService.setItem('user', user);
    } else {
      localStorageService.removeItem('user');
    }
    
    if (token) {
      localStorageService.setItem('auth_token', token);
    } else if (user === null) {
      localStorageService.removeItem('auth_token');
    }
    
    set({ user, token: token || localStorageService.getItem<string>('auth_token') });
  },
  logout: () => {
    localStorageService.removeItem('user');
    localStorageService.removeItem('auth_token');
    set({ user: null, token: null });
  },
}));
export const useAuthStore: UseAuthStore = () => useAuthStoreRaw();
