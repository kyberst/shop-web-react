import { SalesDependencies } from '@/shared/interfaces/dependencies/sales-dependencies.interface';
import { cartStoreHooks } from '@/infrastructure/store/cart.store';
import { orderStoreHooks } from '@/infrastructure/store/order.store';
import { ApiOrderRepository } from '@/infrastructure/repositories/api-order.repository';
import { ApiBillingRepository } from '@/infrastructure/repositories/api-billing.repository';
import { apiClient } from '@/shared/http/api-client';
import { GetAdminOrdersUseCase } from '@/application/use-cases/orders/get-admin-orders.use-case';
import { UpdateOrderStatusUseCase } from '@/application/use-cases/orders/update-order-status.use-case';
import { CreateAdminOrderUseCase } from '@/application/use-cases/orders/create-admin-order.use-case';
import { CheckoutUseCase } from '@/application/use-cases/billing/checkout.use-case';
import { CreatePaymentIntentUseCase } from '@/application/use-cases/billing/create-payment-intent.use-case';

let orderRepoInstance: ApiOrderRepository | null = null;
let billingRepoInstance: ApiBillingRepository | null = null;

const getOrderRepo = () => {
  if (!orderRepoInstance) orderRepoInstance = new ApiOrderRepository(apiClient);
  return orderRepoInstance;
};

const getBillingRepo = () => {
  if (!billingRepoInstance) billingRepoInstance = new ApiBillingRepository(apiClient);
  return billingRepoInstance;
};

let getOrdersUseCaseInstance: GetAdminOrdersUseCase | null = null;
let getAdminOrdersUseCaseInstance: GetAdminOrdersUseCase | null = null;
let updateOrderStatusUseCaseInstance: UpdateOrderStatusUseCase | null = null;
let createAdminOrderUseCaseInstance: CreateAdminOrderUseCase | null = null;
let checkoutUseCaseInstance: CheckoutUseCase | null = null;
let createPaymentIntentUseCaseInstance: CreatePaymentIntentUseCase | null = null;

export const salesDependencies: SalesDependencies = {
  cartStore: cartStoreHooks,
  orderStore: orderStoreHooks,
  get getOrdersUseCase() {
    if (!getOrdersUseCaseInstance) getOrdersUseCaseInstance = new GetAdminOrdersUseCase(getOrderRepo());
    return getOrdersUseCaseInstance;
  },
  get getAdminOrdersUseCase() {
    if (!getAdminOrdersUseCaseInstance) getAdminOrdersUseCaseInstance = new GetAdminOrdersUseCase(getOrderRepo());
    return getAdminOrdersUseCaseInstance;
  },
  get updateOrderStatusUseCase() {
    if (!updateOrderStatusUseCaseInstance) updateOrderStatusUseCaseInstance = new UpdateOrderStatusUseCase(getOrderRepo());
    return updateOrderStatusUseCaseInstance;
  },
  get createAdminOrderUseCase() {
    if (!createAdminOrderUseCaseInstance) createAdminOrderUseCaseInstance = new CreateAdminOrderUseCase(getOrderRepo());
    return createAdminOrderUseCaseInstance;
  },
  get checkoutUseCase() {
    if (!checkoutUseCaseInstance) checkoutUseCaseInstance = new CheckoutUseCase(getBillingRepo());
    return checkoutUseCaseInstance;
  },
  get createPaymentIntentUseCase() {
    if (!createPaymentIntentUseCaseInstance) createPaymentIntentUseCaseInstance = new CreatePaymentIntentUseCase(getBillingRepo());
    return createPaymentIntentUseCaseInstance;
  },
};
