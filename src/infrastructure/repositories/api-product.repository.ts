import { ProductRepository } from '@/domain/repositories/product.repository';
import { ProductQuery } from '@/domain/types/product-query';
import { ProductEntity } from '@/domain/entities/product.entity';
import { PaginatedData } from '@/domain/entities/pagination.entity';
import { ProductMapper, ApiProductDto } from '@/infrastructure/mappers/product.mapper';
import { IHttpClient } from '@/shared/interfaces/core/http-client.interface';
import { buildQueryString } from '@/infrastructure/utils/build-query-string';

/**
 * Implementation of Product Repository
 */
export class ApiProductRepository implements ProductRepository {
  constructor(private httpClient: IHttpClient) {}

  async getAll(options?: ProductQuery): Promise<PaginatedData<ProductEntity>> {
    const qStr = buildQueryString(options);
    const rawData = await this.httpClient.get<PaginatedData<ApiProductDto>>(`/api/products${qStr}`);
    return {
      items: ProductMapper.toDomainList(rawData.items),
      total: rawData.total,
      page: rawData.page,
      limit: rawData.limit || (rawData as any).pageSize,
    };
  }

  async getById(id: string): Promise<ProductEntity> {
    const rawProduct = await this.httpClient.get<ApiProductDto>(`/api/products/${id}`);
    return ProductMapper.toDomain(rawProduct);
  }

  async getByCategory(categoryId: string): Promise<ProductEntity[]> {
    const qStr = buildQueryString({ category: categoryId });
    const rawData = await this.httpClient.get<PaginatedData<ApiProductDto>>(`/api/products${qStr}`);
    return ProductMapper.toDomainList(rawData.items);
  }

  async getAdminProducts(options?: ProductQuery): Promise<PaginatedData<ProductEntity>> {
    const qStr = buildQueryString({ ...options, isAll: true });
    const rawData = await this.httpClient.get<PaginatedData<ApiProductDto>>(`/api/products/admin${qStr}`);
    return {
      items: ProductMapper.toDomainList(rawData.items),
      total: rawData.total,
      page: rawData.page,
      limit: rawData.limit || (rawData as any).pageSize,
    };
  }

  async save(product: Partial<ProductEntity>): Promise<ProductEntity> {
    const rawResult = await this.httpClient.post<ApiProductDto>('/api/products', product);
    return ProductMapper.toDomain(rawResult);
  }

  async update(id: string, product: Partial<ProductEntity>): Promise<void> {
    await this.httpClient.patch(`/api/products/${id}`, product);
  }

  async delete(id: string): Promise<void> {
    await this.httpClient.delete(`/api/products/${id}`);
  }
}

