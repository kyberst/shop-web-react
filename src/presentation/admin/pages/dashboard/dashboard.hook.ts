import { useTranslation } from 'react-i18next';
import { useDependencies } from '@/shared/context/dependencies.context';

/**
 * Hook to manage the Admin Dashboard logic
 */
export const useAdminDashboard = () => {
  const { useAuthStore, useProductStore, useOrderStore } = useDependencies();
  const { t } = useTranslation();
  const user = useAuthStore((s: any) => s.user);
  const { products } = useProductStore();
  const { orders } = useOrderStore();

  // Metric Calculations
  const totalSales = orders.reduce((sum: number, order: any) => sum + order.total, 0);
  const activeProductsCount = products.filter((p: any) => p.isActive !== false).length;
  const uniqueCustomersCount = new Set(orders.map((o: any) => o.customerEmail || o.customer)).size;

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
