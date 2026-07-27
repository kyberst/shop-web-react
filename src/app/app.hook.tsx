import { useDependencies } from '@/shared/context/dependencies.context';
import { useTranslation } from 'react-i18next';

export const useApp = () => {
  const { auth } = useDependencies();
  const user = auth.authStore.useUser();
  const { t } = useTranslation();

  return {
    user,
    t,
  };
};
