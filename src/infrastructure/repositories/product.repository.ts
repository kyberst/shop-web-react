import { Product, AdminProduct } from '@/infrastructure/store/product.store';
import { PaginatedData } from '@/domain/entities/pagination.entity';
import { ProductQueryRequestDto } from '@/application/dtos/request/products/product-query.request.dto';

export interface IProductRepository {
  getAll(options?: ProductQueryRequestDto): Promise<PaginatedData<Product>>;
  getById(id: string): Promise<Product>;
  getByCategory(categoryId: string): Promise<Product[]>;
  getAdminProducts(options?: ProductQueryRequestDto): Promise<PaginatedData<AdminProduct>>;
  save(product: Partial<AdminProduct>): Promise<AdminProduct>;
  update(id: string, product: Partial<AdminProduct>): Promise<void>;
  delete(id: string): Promise<void>;
}
