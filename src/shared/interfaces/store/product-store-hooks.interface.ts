import { ProductResponseDto as Product } from '@/application/dtos/response/products/product.response.dto';
import { CategoryResponseDto as Category } from '@/application/dtos/response/categories/category.response.dto';
import { GetProductsUseCase } from '@/application/use-cases/products/get-products.use-case';
import { GetAdminProductsUseCase } from '@/application/use-cases/products/get-admin-products.use-case';
import { GetAdminCategoriesUseCase } from '@/application/use-cases/categories/get-admin-categories.use-case';
import { ProductQueryRequestDto } from '@/application/dtos/request/products/product-query.request.dto';
import { PaginatedData } from '@/domain/entities/pagination.entity';

export interface ProductActions {
  setProducts(products: Product[]): void;
  setCategories(categories: Category[]): void;
  setIsLoading(isLoading: boolean): void;
  addProduct(product: Product): void;
  updateProduct(id: string, updatedFields: Partial<Product>): void;
  deleteProduct(id: string): void;
  fetchProducts(useCase: GetProductsUseCase, options?: ProductQueryRequestDto): Promise<PaginatedData<Product>>;
  fetchAdminProducts(useCase: GetAdminProductsUseCase, options?: ProductQueryRequestDto): Promise<PaginatedData<Product>>;
  fetchCategories(useCase: GetAdminCategoriesUseCase): Promise<Category[]>;
}

export interface ProductStoreHooks {
  useProducts(): Product[];
  useCategories(): Category[];
  useIsLoading(): boolean;
  useActions(): ProductActions;
}
