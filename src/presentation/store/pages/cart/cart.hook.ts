import { useTranslation } from 'react-i18next';
import { useDependencies } from '@/shared/context/dependencies.context';

/**
 * Logic for the Cart page
 */
export const useCart = () => {
  const { t } = useTranslation();
  const { sales } = useDependencies();
  const { cartStore } = sales;
  const items = cartStore.useItems();
  const { removeItem, updateQuantity } = cartStore.useActions();
  const total = cartStore.useTotal();

  return {
    t,
    items,
    removeItem,
    updateQuantity,
    getTotal: () => total,
  };
};

