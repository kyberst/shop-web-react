import { Toast, ToastType } from '@/shared/types/toast/toast.interface';

export interface ToastActions {
  addToast(message: string, type: ToastType): void;
  removeToast(id: string): void;
}

export interface ToastStoreHooks {
  useToasts(): Toast[];
  useActions(): ToastActions;
}
