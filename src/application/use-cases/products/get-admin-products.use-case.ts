import { ProductRepository } from '@/domain/repositories/product.repository';
import { ProductQueryRequestDto } from '@/application/dtos/request/products/product-query.request.dto';
import { ProductEntity } from '@/domain/entities/product.entity';
import { PaginatedData } from '@/domain/entities/pagination.entity';

export class GetAdminProductsUseCase {
  constructor(private productRepository: ProductRepository) {}

  async execute(options?: ProductQueryRequestDto): Promise<PaginatedData<ProductEntity>> {
    return await this.productRepository.getAdminProducts(options);
  }
}


