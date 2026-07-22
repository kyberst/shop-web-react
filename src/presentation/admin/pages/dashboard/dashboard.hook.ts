import { useTranslation } from 'react-i18next';
import { useDependencies } from '@/shared/context/dependencies.context';

/**
 * Hook to manage the Admin Dashboard logic
 */
export const useAdminDashboard = () => {
  const { auth, product, sales } = useDependencies();
  const { useAuthStore } = auth;
  const { useProductStore } = product;
  const { useOrderStore } = sales;
  const { t } = useTranslation();
  const { user } = useAuthStore();
  const { products } = useProductStore();
  const { orders } = useOrderStore();

  // Metric Calculations
  const totalSales = orders.reduce((sum: number, order) => sum + order.total, 0);
  const activeProductsCount = products.filter((p) => p.isActive !== false).length;
  const uniqueCustomersCount = new Set(orders.map((o) => o.customerEmail || o.customer)).size;

  return {
    t,
    user,
    products,
    orders,
    totalSales,
    activeProductsCount,
    uniqueCustomersCount,
  };
};
