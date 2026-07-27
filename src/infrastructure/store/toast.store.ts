import { create } from 'zustand';
import { ToastState } from '@/shared/types/toast/toast-state.interface';
import { ToastStoreHooks, ToastActions } from '@/shared/interfaces/store/toast-store-hooks.interface';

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


const stableActions: ToastActions = {

      addToast: useToastStoreRaw.getState().addToast,
      removeToast: useToastStoreRaw.getState().removeToast,
    
};

export const toastStoreHooks: ToastStoreHooks = {
  useToasts: () => useToastStoreRaw((state) => state.toasts),
  useActions: (): ToastActions => stableActions
};
