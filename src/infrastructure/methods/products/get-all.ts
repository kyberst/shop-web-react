import { apiClient } from '@/shared/http/api-client';
import { buildQueryString } from '@/infrastructure/utils/build-query-string';
import { ProductResponseDto as Product } from '@/application/dtos/response/products/product.response.dto';
import { ProductQueryRequestDto } from '@/application/dtos/request/products/product-query.request.dto';
import { PaginatedData } from '@/domain/entities/pagination.entity';

export async function getAllProducts(options?: ProductQueryRequestDto): Promise<PaginatedData<Product>> {
  const qStr = buildQueryString(options);
  return await apiClient.get<PaginatedData<Product>>(`/api/products${qStr}`);
}
