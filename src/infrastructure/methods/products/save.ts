import { apiClient } from '@/shared/http/api-client';
import { AdminProductResponseDto as AdminProduct } from '@/application/dtos/response/products/admin-product.response.dto';

export async function saveProduct(product: Partial<AdminProduct>): Promise<AdminProduct> {
  return await apiClient.post<AdminProduct>('/api/products', product);
}
