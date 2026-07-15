import { useDependencies } from '@/shared/context/dependencies.context';

/**
 * Hook to manage Toast logic
 */
export const useToast = () => {
  const { useToastStore } = useDependencies();
  const { toasts, removeToast } = useToastStore();
  return { toasts, removeToast };
};
