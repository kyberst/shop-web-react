import { apiClient } from '@/shared/http/api-client';
import { buildQueryString } from '@/infrastructure/utils/build-query-string';
import { AdminProductResponseDto as AdminProduct } from '@/application/dtos/response/products/admin-product.response.dto';
import { ProductQueryRequestDto } from '@/application/dtos/request/products/product-query.request.dto';
import { PaginatedData } from '@/domain/entities/pagination.entity';

export async function getAdminProducts(options?: ProductQueryRequestDto): Promise<PaginatedData<AdminProduct>> {
  const qStr = buildQueryString({ ...options, isAll: true });
  return await apiClient.get<PaginatedData<AdminProduct>>(`/api/products${qStr}`);
}
