import { ProductRepository } from '@/domain/repositories/product.repository';
import { ProductResponseDto as ProductDto } from '@/application/dtos/response/products/product.response.dto';
import { ProductEntity } from '@/domain/entities/product.entity';

export class SaveProductUseCase {
  constructor(private saveProductRepository: ProductRepository, private updateProductRepository: ProductRepository) {}

  async execute(product: Partial<ProductEntity>): Promise<ProductEntity> {
    if (product.name || !product.id) { 
       if (!product.id) {       }
    }
    
    // Business logic validations
    if (product.category) {
       ProductEntity.validateCategory(product.category);
    }
    if (product.moq !== undefined) {
       ProductEntity.validateMoq(product.moq);
    }

    if (product.id) {
      await this.updateProductRepository.update(product.id, product);
      return product as ProductEntity;
    }

    return await this.saveProductRepository.save(product);
  }
}

