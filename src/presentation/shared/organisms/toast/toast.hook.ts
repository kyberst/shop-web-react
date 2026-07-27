import { useDependencies } from '@/shared/context/dependencies.context';

/**
 * Hook to manage Toast logic
 */
export const useToast = () => {
  const { shared } = useDependencies();
  const { toastStore } = shared;
  const toasts = toastStore.useToasts();
  const { removeToast } = toastStore.useActions();
  return { toasts, removeToast };
};
