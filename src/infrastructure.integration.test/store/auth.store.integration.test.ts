import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { useAuthStoreRaw } from '@/infrastructure/store/auth.store';
import { AuthUserResponseDto as AuthUser } from '@/application/dtos/response/auth/auth-user.response.dto';

describe('useAuthStore', () => {
  beforeEach(() => {
    localStorage.clear();
    useAuthStoreRaw.getState().logout();
  });

  it('should initialize with null user and token', () => {
    expect(useAuthStoreRaw.getState().user).toBeNull();
    expect(useAuthStoreRaw.getState().token).toBeNull();
  });

  it('should set auth and save to local storage', () => {
    const user: any = { id: '1', email: 'test@example.com', name: 'Test', role: 'user' };
    const token = 'my-token';
    
    useAuthStoreRaw.getState().setAuth(user, token);
    
    expect(useAuthStoreRaw.getState().user).toEqual(user);
    expect(useAuthStoreRaw.getState().token).toBe(token);
    expect(localStorage.getItem('user')).toBe(JSON.stringify(user));
    expect(localStorage.getItem('auth_token')).toBe(token);
  });

  it('should logout and clear local storage', () => {
    const user: any = { id: '1', email: 'test@example.com', name: 'Test', role: 'user' };
    const token = 'my-token';
    useAuthStoreRaw.getState().setAuth(user, token);
    
    useAuthStoreRaw.getState().logout();
    
    expect(useAuthStoreRaw.getState().user).toBeNull();
    expect(useAuthStoreRaw.getState().token).toBeNull();
    expect(localStorage.getItem('user')).toBeNull();
    expect(localStorage.getItem('auth_token')).toBeNull();
  });
});
