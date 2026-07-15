import { ProductEntity } from '@/domain/entities/product.entity';
import { ProductResponseDto } from '@/application/dtos/response/products/product.response.dto';
import { AdminProductResponseDto } from '@/application/dtos/response/products/admin-product.response.dto';

/**
 * Mapper class to transform raw API product DTOs into Domain Entities and vice versa.
 */
export class ProductMapper {
  static toDomain(dto: ProductResponseDto | AdminProductResponseDto): ProductEntity {
    if (!dto) {
      throw new Error('[ProductMapper] Cannot map undefined or null to ProductEntity.');
    }

    return new ProductEntity(
      dto.id,
      dto.name || '',
      dto.description || '',
      dto.price || 0,
      dto.category || '',
      dto.imageUrl || '',
      dto.moq ?? 1,
      dto.rating ?? 5,
      dto.supplierName ?? '',
      dto.supplierCountry ?? '',
      dto.isTradeAssurance ?? false,
      dto.isVerified ?? false,
      dto.isActive ?? true
    );
  }

  static toDomainList(dtos: (ProductResponseDto | AdminProductResponseDto)[]): ProductEntity[] {
    if (!dtos || !Array.isArray(dtos)) {
      return [];
    }
    return dtos.map(dto => this.toDomain(dto));
  }

  static toDTO(entity: ProductEntity): ProductResponseDto {
    if (!entity) {
      throw new Error('[ProductMapper] Cannot map undefined or null ProductEntity to DTO.');
    }

    return {
      id: entity.id,
      name: entity.name,
      description: entity.description,
      price: entity.price,
      category: entity.category,
      imageUrl: entity.imageUrl,
      moq: entity.moq,
      rating: entity.rating,
      supplierName: entity.supplierName,
      supplierCountry: entity.supplierCountry,
      isTradeAssurance: entity.isTradeAssurance,
      isVerified: entity.isVerified,
      isActive: entity.isActive
    };
  }
}
