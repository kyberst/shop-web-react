import { useTranslation } from 'react-i18next';

/**
 * Hook to manage the About Us page logic
 */
export const useAboutUs = () => {
  const { t } = useTranslation();
  return { t };
};
