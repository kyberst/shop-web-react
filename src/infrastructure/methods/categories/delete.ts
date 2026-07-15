import { apiClient } from '@/shared/http/api-client';

export async function deleteCategory(id: string): Promise<void> {
  await apiClient.delete(`/api/categories/${id}`);
}
