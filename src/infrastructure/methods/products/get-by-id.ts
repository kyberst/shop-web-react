import { apiClient } from '@/shared/http/api-client';
import { ProductResponseDto as Product } from '@/application/dtos/response/products/product.response.dto';

export async function getProductById(id: string): Promise<Product> {
  return await apiClient.get<Product>(`/api/products/${id}`);
}
