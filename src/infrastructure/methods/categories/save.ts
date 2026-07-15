import { apiClient } from '@/shared/http/api-client';
import { CategoryResponseDto as Category } from '@/application/dtos/response/categories/category.response.dto';

export async function saveCategory(category: Partial<Category>): Promise<Category> {
  return await apiClient.post<Category>('/api/categories', category);
}

