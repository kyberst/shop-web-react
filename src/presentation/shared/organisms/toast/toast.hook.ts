import { useDependencies } from '@/shared/context/dependencies.context';

/**
 * Hook to manage Toast logic
 */
export const useToast = () => {
  const { shared } = useDependencies();
  const { useToastStore } = shared;
  const { toasts, removeToast } = useToastStore();
  return { toasts, removeToast };
};
