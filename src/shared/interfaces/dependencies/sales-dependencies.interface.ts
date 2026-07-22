import { UseCartStore } from '@/shared/interfaces/store/use-cart-store.interface';
import { UseOrderStore } from '@/shared/interfaces/store/use-order-store.interface';
import { GetAdminOrdersUseCase } from '@/application/use-cases/orders/get-admin-orders.use-case';
import { UpdateOrderStatusUseCase } from '@/application/use-cases/orders/update-order-status.use-case';
import { CreateAdminOrderUseCase } from '@/application/use-cases/orders/create-admin-order.use-case';
import { CheckoutUseCase } from '@/application/use-cases/billing/checkout.use-case';
import { CreatePaymentIntentUseCase } from '@/application/use-cases/billing/create-payment-intent.use-case';

export interface SalesDependencies {
  useCartStore: UseCartStore;
  useOrderStore: UseOrderStore;
  getOrdersUseCase: GetAdminOrdersUseCase;
  getAdminOrdersUseCase: GetAdminOrdersUseCase;
  updateOrderStatusUseCase: UpdateOrderStatusUseCase;
  createAdminOrderUseCase: CreateAdminOrderUseCase;
  checkoutUseCase: CheckoutUseCase;
  createPaymentIntentUseCase: CreatePaymentIntentUseCase;
}
