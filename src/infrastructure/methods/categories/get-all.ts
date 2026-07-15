import { apiClient } from '@/shared/http/api-client';
import { CategoryResponseDto as Category } from '@/application/dtos/response/categories/category.response.dto';

export async function getAllCategories(): Promise<Category[]> {
  return await apiClient.get<Category[]>('/api/categories');
}

