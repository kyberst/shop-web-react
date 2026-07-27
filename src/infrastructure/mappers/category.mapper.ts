import { Category, CategoryEntity } from '@/domain/entities/category.entity';
import { ValidatorService } from '@/shared/validation/validator.service';
import { AnySchema } from 'ajv';

export interface ApiCategoryDto {
  id: string;
  name: string;
  slug?: string;
  description?: string;
  image?: string;
  isActive?: boolean;
}

const apiCategorySchema: AnySchema = {
  type: 'object',
  properties: {
    id: { type: 'string' },
    name: { type: 'string' },
    slug: { type: 'string', nullable: true },
    description: { type: 'string', nullable: true },
    image: { type: 'string', nullable: true },
    isActive: { type: 'boolean', nullable: true },
  },
  required: ['id', 'name'],
  additionalProperties: true,
};

export class CategoryMapper {
  static toDomain(dto: ApiCategoryDto): Category {
    if (!dto) {
      throw new Error('[CategoryMapper] Cannot map undefined or null to Category.');
    }

    ValidatorService.validate<ApiCategoryDto>(apiCategorySchema, dto);

    return new CategoryEntity(
      dto.id,
      dto.name,
      dto.slug || dto.name.toLowerCase().replace(/\s+/g, '-'),
      dto.description || '',
      dto.image || '',
      dto.isActive ?? true
    );
  }
}

