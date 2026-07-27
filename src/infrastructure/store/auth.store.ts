import { create } from 'zustand';
import { AuthState } from '@/domain/entities/auth-state';
import { AuthUserResponseDto } from '@/application/dtos/response/auth/auth-user.response.dto';
import { localStorageService } from '@/infrastructure/services/storage/local-storage.service';
import { AuthStoreHooks, AuthActions } from '@/shared/interfaces/store/auth-store-hooks.interface';

export const useAuthStoreRaw = create<AuthState>((set) => ({
  user: localStorageService.getItem<AuthUserResponseDto>('user'),
  token: localStorageService.getItem<string>('auth_token'),
  setAuth: (user, token) => {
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


const stableActions: AuthActions = {

      setUser: (user) => useAuthStoreRaw.getState().setAuth(user, null),
      setToken: (token) => useAuthStoreRaw.getState().setAuth(useAuthStoreRaw.getState().user, token),
      logout: useAuthStoreRaw.getState().logout,
    
};

export const authStoreHooks: AuthStoreHooks = {
  useUser: () => useAuthStoreRaw((state) => state.user),
  useToken: () => useAuthStoreRaw((state) => state.token),
  useIsAuthenticated: () => useAuthStoreRaw((state) => !!state.token),
  useActions: (): AuthActions => stableActions
};
