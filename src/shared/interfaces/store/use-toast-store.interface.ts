import { ToastState } from '@/shared/types/toast/toast-state.interface';

export interface UseToastStore {
  (): ToastState;
  <U>(selector: (state: ToastState) => U): U;
}
