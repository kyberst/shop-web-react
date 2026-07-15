import { useAuthStore } from '../infrastructure/store/auth.store';
import { useTranslation } from 'react-i18next';

export const useApp = () => {
  const { user } = useAuthStore();
  const { t } = useTranslation();

  return {
    user,
    t,
  };
};
