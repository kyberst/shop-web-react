export interface DashboardStatsProps {
  totalSales: number;
  totalOrders: number;
  activeProductsCount: number;
  uniqueCustomersCount: number;
  t: (key: string) => string;
}
