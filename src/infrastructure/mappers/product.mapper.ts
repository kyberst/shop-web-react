import { ProductEntity } from '@/domain/entities/product.entity';
import { ValidatorService } from '@/shared/validation/validator.service';
import { AnySchema } from 'ajv';

export interface ApiProductDto {
  id: string;
  name?: string;
  description?: string;
  price?: number;
  category?: string;
  imageUrl?: string;
  moq?: number;
  rating?: number;
  supplierName?: string;
  supplierCountry?: string;
  isTradeAssurance?: boolean;
  isVerified?: boolean;
  isActive?: boolean;
}

const apiProductSchema: AnySchema = {
  type: 'object',
  properties: {
    id: { type: 'string' },
    name: { type: 'string', nullable: true },
    description: { type: 'string', nullable: true },
    price: { type: 'number', nullable: true },
    category: { type: 'string', nullable: true },
    imageUrl: { type: 'string', nullable: true },
    moq: { type: 'number', nullable: true },
    rating: { type: 'number', nullable: true },
    supplierName: { type: 'string', nullable: true },
    supplierCountry: { type: 'string', nullable: true },
    isTradeAssurance: { type: 'boolean', nullable: true },
    isVerified: { type: 'boolean', nullable: true },
    isActive: { type: 'boolean', nullable: true },
  },
  required: ['id'],
  additionalProperties: true,
};

/**
 * Mapper class to transform raw API product DTOs into Domain Entities.
 */
export class ProductMapper {
  static toDomain(dto: ApiProductDto): ProductEntity {
    if (!dto) {
      throw new Error('[ProductMapper] Cannot map undefined or null to ProductEntity.');
    }

    ValidatorService.validate<ApiProductDto>(apiProductSchema, dto);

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

  static toDomainList(dtos: ApiProductDto[]): ProductEntity[] {
    if (!dtos || !Array.isArray(dtos)) {
      return [];
    }
    return dtos.map(dto => this.toDomain(dto));
  }
}

