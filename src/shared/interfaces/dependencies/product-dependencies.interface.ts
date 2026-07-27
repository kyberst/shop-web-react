import { ProductStoreHooks } from '@/shared/interfaces/store/product-store-hooks.interface';
import { GetProductsUseCase } from '@/application/use-cases/products/get-products.use-case';
import { GetAdminProductsUseCase } from '@/application/use-cases/products/get-admin-products.use-case';
import { GetProductByIdUseCase } from '@/application/use-cases/products/get-product-by-id.use-case';
import { FilterProductsUseCase } from '@/application/use-cases/products/filter-products.use-case';
import { SaveProductUseCase } from '@/application/use-cases/products/save-product.use-case';
import { DeleteProductUseCase } from '@/application/use-cases/products/delete-product.use-case';
import { GetAdminCategoriesUseCase } from '@/application/use-cases/categories/get-admin-categories.use-case';
import { SaveCategoryUseCase } from '@/application/use-cases/categories/save-category.use-case';
import { DeleteCategoryUseCase } from '@/application/use-cases/categories/delete-category.use-case';

export interface ProductDependencies {
  productStore: ProductStoreHooks;
  getProductsUseCase: GetProductsUseCase;
  getAdminProductsUseCase: GetAdminProductsUseCase;
  getProductByIdUseCase: GetProductByIdUseCase;
  filterProductsUseCase: FilterProductsUseCase;
  saveProductUseCase: SaveProductUseCase;
  deleteProductUseCase: DeleteProductUseCase;
  getCategoriesUseCase: GetAdminCategoriesUseCase;
  getAdminCategoriesUseCase: GetAdminCategoriesUseCase;
  saveCategoryUseCase: SaveCategoryUseCase;
  deleteCategoryUseCase: DeleteCategoryUseCase;
}
