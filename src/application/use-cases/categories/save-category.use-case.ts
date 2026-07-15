import { CategoryRepository } from '@/domain/repositories/category.repository';
import { CategoryResponseDto } from '@/application/dtos/response/categories/category.response.dto';
import { CreateCategoryRequestDto } from '@/application/dtos/request/categories/create-category.request.dto';

export class SaveCategoryUseCase {
  constructor(private saveCategoryRepository: CategoryRepository, private updateCategoryRepository: CategoryRepository) {}

  async execute(category: Partial<CategoryResponseDto>): Promise<CategoryResponseDto> {
    // Validate category name if provided
    if (category.name) {    }

    if (category.id) {
      await this.updateCategoryRepository.update(category.id, category.name!);
      return category as CategoryResponseDto;
    }

    const savedCategory = await this.saveCategoryRepository.save(category as any);
    
    return {
      id: savedCategory.id,
      name: savedCategory.name,
      slug: savedCategory.slug,
      description: savedCategory.description,
      image: savedCategory.image,
      isActive: savedCategory.isActive
    };
  }
}
