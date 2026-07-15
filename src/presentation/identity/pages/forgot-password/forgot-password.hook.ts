import { useTranslation } from 'react-i18next';

/**
 * Logic for the ForgotPassword page
 */
export const useForgotPassword = () => {
  const { t } = useTranslation();

  return {
    t,
  };
};
