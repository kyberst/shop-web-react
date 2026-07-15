import { apiClient } from '@/shared/http/api-client';
import { AdminProductResponseDto as AdminProduct } from '@/application/dtos/response/products/admin-product.response.dto';

export async function updateProduct(id: string, product: Partial<AdminProduct>): Promise<void> {
  await apiClient.patch(`/api/products/${id}`, product);
}
