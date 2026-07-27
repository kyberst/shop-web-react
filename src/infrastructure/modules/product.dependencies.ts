import { ProductDependencies } from '@/shared/interfaces/dependencies/product-dependencies.interface';
import { productStoreHooks } from '@/infrastructure/store/product.store';
import { ApiProductRepository } from '@/infrastructure/repositories/api-product.repository';
import { ApiCategoryRepository } from '@/infrastructure/repositories/api-category.repository';
import { apiClient } from '@/shared/http/api-client';
import { GetProductsUseCase } from '@/application/use-cases/products/get-products.use-case';
import { GetAdminProductsUseCase } from '@/application/use-cases/products/get-admin-products.use-case';
import { GetProductByIdUseCase } from '@/application/use-cases/products/get-product-by-id.use-case';
import { FilterProductsUseCase } from '@/application/use-cases/products/filter-products.use-case';
import { SaveProductUseCase } from '@/application/use-cases/products/save-product.use-case';
import { DeleteProductUseCase } from '@/application/use-cases/products/delete-product.use-case';
import { GetAdminCategoriesUseCase } from '@/application/use-cases/categories/get-admin-categories.use-case';
import { SaveCategoryUseCase } from '@/application/use-cases/categories/save-category.use-case';
import { DeleteCategoryUseCase } from '@/application/use-cases/categories/delete-category.use-case';
import { eventBus } from '@/shared/core/cqrs/event';

const productRepo = new ApiProductRepository(apiClient);
const categoryRepo = new ApiCategoryRepository(apiClient);

const getProductsUseCase = new GetProductsUseCase(productRepo);
const getAdminProductsUseCase = new GetAdminProductsUseCase(productRepo);
const getProductByIdUseCase = new GetProductByIdUseCase(productRepo);
const filterProductsUseCase = new FilterProductsUseCase();
const saveProductUseCase = new SaveProductUseCase(productRepo, eventBus);
const deleteProductUseCase = new DeleteProductUseCase(productRepo, eventBus);
const getCategoriesUseCase = new GetAdminCategoriesUseCase(categoryRepo);
const getAdminCategoriesUseCase = new GetAdminCategoriesUseCase(categoryRepo);
const saveCategoryUseCase = new SaveCategoryUseCase(categoryRepo, eventBus);
const deleteCategoryUseCase = new DeleteCategoryUseCase(categoryRepo, eventBus);

export const productDependencies: ProductDependencies = {
  productStore: productStoreHooks,
  getProductsUseCase,
  getAdminProductsUseCase,
  getProductByIdUseCase,
  filterProductsUseCase,
  saveProductUseCase,
  deleteProductUseCase,
  getCategoriesUseCase,
  getAdminCategoriesUseCase,
  saveCategoryUseCase,
  deleteCategoryUseCase,
};
