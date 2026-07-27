import { SharedDependencies } from '@/shared/interfaces/dependencies/shared-dependencies.interface';
import { toastStoreHooks } from '@/infrastructure/store/toast.store';

export const sharedDependencies: SharedDependencies = {
  toastStore: toastStoreHooks,
};
