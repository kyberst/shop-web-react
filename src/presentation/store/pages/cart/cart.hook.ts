import { useTranslation } from 'react-i18next';
import { useDependencies } from '@/shared/context/dependencies.context';

/**
 * Logic for the Cart page
 */
export const useCart = () => {
  const { t } = useTranslation();
  const { useCartStore } = useDependencies();
  const { items, removeItem, updateQuantity, getTotal } = useCartStore();

  return {
    t,
    items,
    removeItem,
    updateQuantity,
    getTotal,
  };
};

