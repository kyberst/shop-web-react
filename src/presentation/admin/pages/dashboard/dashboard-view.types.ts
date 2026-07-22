import { AuthUser } from '@/shared/types/auth.types';
import { Product } from '@/domain/entities/product.entity';
import { Order } from '@/domain/entities/order.entity';
import { TFunction } from 'i18next';

export interface AdminDashboardViewProps {
  t: TFunction;
  user: AuthUser | null;
  products: Product[];
  orders: Order[];
  totalSales: number;
  activeProductsCount: number;
  uniqueCustomersCount: number;
}
