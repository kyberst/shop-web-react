import { useTranslation } from 'react-i18next';

/**
 * Hook to manage the Privacy page logic
 */
export const usePrivacy = () => {
  const { t } = useTranslation();
  return { t };
};
