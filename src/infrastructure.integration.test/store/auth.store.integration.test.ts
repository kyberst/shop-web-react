import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { useAuthStore } from '../../infrastructure/store/auth.store';
import { AuthUserResponseDto as AuthUser } from '@/application/dtos/response/auth/auth-user.response.dto';

describe('useAuthStore', () => {
  beforeEach(() => {
    localStorage.clear();
    useAuthStore.getState().logout();
  });

  it('should initialize with null user and token', () => {
    expect(useAuthStore.getState().user).toBeNull();
    expect(useAuthStore.getState().token).toBeNull();
  });

  it('should set auth and save to local storage', () => {
    const user: AuthUser = { id: '1', email: 'test@example.com', name: 'Test', role: 'user' };
    const token = 'my-token';
    
    useAuthStore.getState().setAuth(user, token);
    
    expect(useAuthStore.getState().user).toEqual(user);
    expect(useAuthStore.getState().token).toBe(token);
    expect(localStorage.getItem('user')).toBe(JSON.stringify(user));
    expect(localStorage.getItem('auth_token')).toBe(token);
  });

  it('should logout and clear local storage', () => {
    const user: AuthUser = { id: '1', email: 'test@example.com', name: 'Test', role: 'user' };
    const token = 'my-token';
    useAuthStore.getState().setAuth(user, token);
    
    useAuthStore.getState().logout();
    
    expect(useAuthStore.getState().user).toBeNull();
    expect(useAuthStore.getState().token).toBeNull();
    expect(localStorage.getItem('user')).toBeNull();
    expect(localStorage.getItem('auth_token')).toBeNull();
  });
});
