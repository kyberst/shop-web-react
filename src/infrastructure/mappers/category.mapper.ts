import { Category, CategoryEntity } from '@/domain/entities/category.entity';
import { CategoryResponseDto } from '@/application/dtos/response/categories/category.response.dto';

export class CategoryMapper {
  static toDomain(dto: CategoryResponseDto): Category {
    return new CategoryEntity(
      dto.id,
      dto.name,
      dto.slug,
      dto.description,
      dto.image,
      dto.isActive
    );
  }

  static toDto(entity: Category): CategoryResponseDto {
    return {
      id: entity.id,
      name: entity.name,
      slug: entity.slug,
      description: entity.description,
      image: entity.image,
      isActive: entity.isActive
    };
  }
}
