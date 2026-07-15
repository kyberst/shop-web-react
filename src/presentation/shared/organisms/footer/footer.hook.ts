import { useTranslation } from 'react-i18next';

/**
 * Hook to manage the Footer logic
 */
export const useFooter = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();
  return { t, currentYear };
};
