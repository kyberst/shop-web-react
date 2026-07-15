import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import { useToastStore } from '../../infrastructure/store/toast.store';

describe('useToastStore', () => {
  beforeEach(() => {
    useToastStore.getState().toasts = [];
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should initialize with no toasts', () => {
    expect(useToastStore.getState().toasts).toEqual([]);
  });

  it('should add a toast with default info type', () => {
    useToastStore.getState().addToast('Test Message');
    
    const toasts = useToastStore.getState().toasts;
    expect(toasts.length).toBe(1);
    expect(toasts[0].message).toBe('Test Message');
    expect(toasts[0].type).toBe('info');
    expect(toasts[0].id).toBeDefined();
  });

  it('should add a toast with specific type', () => {
    useToastStore.getState().addToast('Error occurred', 'error');
    
    const toasts = useToastStore.getState().toasts;
    expect(toasts.length).toBe(1);
    expect(toasts[0].message).toBe('Error occurred');
    expect(toasts[0].type).toBe('error');
  });

  it('should remove toast manually', () => {
    useToastStore.getState().addToast('Test');
    const toast = useToastStore.getState().toasts[0];
    
    useToastStore.getState().removeToast(toast.id);
    expect(useToastStore.getState().toasts.length).toBe(0);
  });

  it('should auto-remove toast after timeout', () => {
    useToastStore.getState().addToast('Test');
    expect(useToastStore.getState().toasts.length).toBe(1);
    
    vi.advanceTimersByTime(3000);
    
    expect(useToastStore.getState().toasts.length).toBe(0);
  });
});
