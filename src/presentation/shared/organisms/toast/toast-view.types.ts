import { Toast } from '@/shared/types/toast/toast.interface';

export interface ToastViewProps {
  toasts: Toast[];
  removeToast: (id: string) => void;
}
