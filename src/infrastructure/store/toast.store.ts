import { create } from 'zustand';
import { ToastState } from '@/shared/types/toast/toast-state.interface';

import { UseToastStore } from '@/shared/interfaces/store/use-toast-store.interface';

export const useToastStoreRaw = create<ToastState>((set) => ({
  toasts: [],
  addToast: (message, type = 'info') => {
    const id = Math.random().toString(36).substring(7);
    set((state) => ({
      toasts: [...state.toasts, { id, message, type }]
    }));
    setTimeout(() => {
      set((state) => ({
        toasts: state.toasts.filter((t) => t.id !== id)
      }));
    }, 3000);
  },
  removeToast: (id) => set((state) => ({
    toasts: state.toasts.filter((t) => t.id !== id)
  }))
}));
export const useToastStore: UseToastStore = () => useToastStoreRaw();
