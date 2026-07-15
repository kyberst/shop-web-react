import { apiClient } from '@/shared/http/api-client';

export async function deleteProduct(id: string): Promise<void> {
  await apiClient.delete(`/api/products/${id}`);
}
