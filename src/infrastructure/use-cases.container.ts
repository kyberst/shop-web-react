import { ApiAuthRepository } from './repositories/api-auth.repository';
import { ApiCategoryRepository } from './repositories/api-category.repository';
import { ApiProductRepository } from './repositories/api-product.repository';
import { ApiOrderRepository } from './repositories/api-order.repository';
import { ApiBillingRepository } from './repositories/api-billing.repository';

import { LoginUseCase } from '@/application/use-cases/auth/login.use-case';
import { RegisterUseCase } from '@/application/use-cases/auth/register.use-case';
import { ForgotPasswordUseCase } from '@/application/use-cases/auth/forgot-password.use-case';

import { GetAdminCategoriesUseCase } from '@/application/use-cases/categories/get-admin-categories.use-case';
import { SaveCategoryUseCase } from '@/application/use-cases/categories/save-category.use-case';
import { DeleteCategoryUseCase } from '@/application/use-cases/categories/delete-category.use-case';

import { GetAdminProductsUseCase } from '@/application/use-cases/products/get-admin-products.use-case';
import { SaveProductUseCase } from '@/application/use-cases/products/save-product.use-case';
import { DeleteProductUseCase } from '@/application/use-cases/products/delete-product.use-case';
import { GetProductsUseCase } from '@/application/use-cases/products/get-products.use-case';
import { GetProductByIdUseCase } from '@/application/use-cases/products/get-product-by-id.use-case';
import { FilterProductsUseCase } from '@/application/use-cases/products/filter-products.use-case';

import { GetAdminOrdersUseCase } from '@/application/use-cases/orders/get-admin-orders.use-case';
import { UpdateOrderStatusUseCase } from '@/application/use-cases/orders/update-order-status.use-case';

import { CheckoutUseCase } from '@/application/use-cases/billing/checkout.use-case';

// Concrete Infrastructure Repositories
const authRepository = new ApiAuthRepository();
const categoryRepository = new ApiCategoryRepository();
const productRepository = new ApiProductRepository();
const orderRepository = new ApiOrderRepository();
const billingRepository = new ApiBillingRepository();

// Centralized Use Cases Instances
export const loginUseCase = new LoginUseCase(authRepository);
export const registerUseCase = new RegisterUseCase(authRepository);
export const forgotPasswordUseCase = new ForgotPasswordUseCase(authRepository);

export const getAdminCategoriesUseCase = new GetAdminCategoriesUseCase(categoryRepository);
export const saveCategoryUseCase = new SaveCategoryUseCase(categoryRepository, categoryRepository);
export const deleteCategoryUseCase = new DeleteCategoryUseCase(categoryRepository);

export const getAdminProductsUseCase = new GetAdminProductsUseCase(productRepository);
export const getProductsUseCase = new GetProductsUseCase(productRepository);
export const getProductByIdUseCase = new GetProductByIdUseCase(productRepository);
export const filterProductsUseCase = new FilterProductsUseCase();
export const saveProductUseCase = new SaveProductUseCase(productRepository, productRepository);
export const deleteProductUseCase = new DeleteProductUseCase(productRepository);

export const getAdminOrdersUseCase = new GetAdminOrdersUseCase(orderRepository);
export const updateOrderStatusUseCase = new UpdateOrderStatusUseCase(orderRepository);

export const checkoutUseCase = new CheckoutUseCase(billingRepository);
