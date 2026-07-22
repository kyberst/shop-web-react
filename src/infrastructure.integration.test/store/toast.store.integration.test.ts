import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import { useToastStoreRaw } from '@/infrastructure/store/toast.store';

describe('useToastStore', () => {
  beforeEach(() => {
    useToastStoreRaw.getState().toasts = [];
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should initialize with no toasts', () => {
    expect(useToastStoreRaw.getState().toasts).toEqual([]);
  });

  it('should add a toast with default info type', () => {
    useToastStoreRaw.getState().addToast('Test Message');
    
    const toasts = useToastStoreRaw.getState().toasts;
    expect(toasts.length).toBe(1);
    expect(toasts[0].message).toBe('Test Message');
    expect(toasts[0].type).toBe('info');
    expect(toasts[0].id).toBeDefined();
  });

  it('should add a toast with specific type', () => {
    useToastStoreRaw.getState().addToast('Error occurred', 'error');
    
    const toasts = useToastStoreRaw.getState().toasts;
    expect(toasts.length).toBe(1);
    expect(toasts[0].message).toBe('Error occurred');
    expect(toasts[0].type).toBe('error');
  });

  it('should remove toast manually', () => {
    useToastStoreRaw.getState().addToast('Test');
    const toast = useToastStoreRaw.getState().toasts[0];
    
    useToastStoreRaw.getState().removeToast(toast.id);
    expect(useToastStoreRaw.getState().toasts.length).toBe(0);
  });

  it('should auto-remove toast after timeout', () => {
    useToastStoreRaw.getState().addToast('Test');
    expect(useToastStoreRaw.getState().toasts.length).toBe(1);
    
    vi.advanceTimersByTime(3000);
    
    expect(useToastStoreRaw.getState().toasts.length).toBe(0);
  });
});
