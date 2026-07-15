import { AuthUserResponseDto as AuthUser } from '@/application/dtos/response/auth/auth-user.response.dto';
import { ProductResponseDto as Product } from '@/application/dtos/response/products/product.response.dto';
import { OrderResponseDto as Order } from '@/application/dtos/response/orders/order.response.dto';

export interface AdminDashboardViewProps {
  t: any;
  user: AuthUser | null;
  products: Product[];
  orders: Order[];
  totalSales: number;
  activeProductsCount: number;
  uniqueCustomersCount: number;
}
