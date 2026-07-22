import { SharedDependencies } from '@/shared/interfaces/dependencies/shared-dependencies.interface';
import { useToastStore } from '@/infrastructure/store/toast.store';

export const sharedDependencies: SharedDependencies = {
  useToastStore,
};
