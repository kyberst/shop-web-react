import { apiClient } from '@/shared/http/api-client';
import { UpdateCategoryRequestDto as CategoryPayload } from '@/application/dtos/request/categories/update-category.request.dto';

export async function updateCategory(id: string, name: string): Promise<void> {
  const payload: CategoryPayload = { name };
  await apiClient.patch(`/api/categories/${id}`, payload);
}

