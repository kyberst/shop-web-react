import { CategoryRepository } from '@/domain/repositories/category.repository';
import { Category } from '@/domain/entities/category.entity';
import { CategoryMapper, ApiCategoryDto } from '@/infrastructure/mappers/category.mapper';
import { IHttpClient } from '@/shared/interfaces/core/http-client.interface';

/**
 * Implementation of Category Repository
 */
export class ApiCategoryRepository implements CategoryRepository {
  constructor(private httpClient: IHttpClient) {}

  async getAll(): Promise<Category[]> {
    const dtos = await this.httpClient.get<ApiCategoryDto[]>('/api/categories');
    return dtos.map(CategoryMapper.toDomain);
  }

  async getById(id: string): Promise<Category> {
    const dto = await this.httpClient.get<ApiCategoryDto>(`/api/categories/${id}`);
    return CategoryMapper.toDomain(dto);
  }

  async save(category: Partial<Category>): Promise<Category> {
    const dto = await this.httpClient.post<ApiCategoryDto>('/api/categories', category);
    return CategoryMapper.toDomain(dto);
  }

  async update(id: string, data: Partial<Category>): Promise<void> {
    await this.httpClient.patch(`/api/categories/${id}`, data);
  }

  async delete(id: string): Promise<void> {
    await this.httpClient.delete(`/api/categories/${id}`);
  }
}
