import { ProductEntity } from '@/domain/entities/product.entity';
import { PaginatedData } from '@/domain/entities/pagination.entity';
import { ProductQuery } from '@/domain/types/product-query';

export abstract class ProductRepository {
  abstract getAll(options?: ProductQuery): Promise<PaginatedData<ProductEntity>>;
  abstract getById(id: string): Promise<ProductEntity>;
  abstract getByCategory(categoryId: string): Promise<ProductEntity[]>;
  abstract getAdminProducts(options?: ProductQuery): Promise<PaginatedData<ProductEntity>>;
  abstract save(product: Partial<ProductEntity>): Promise<ProductEntity>;
  abstract update(id: string, product: Partial<ProductEntity>): Promise<void>;
  abstract delete(id: string): Promise<void>;
}

