import { CategoryRepository } from '@/domain/repositories/category.repository';
import { CategoryResponseDto } from '@/application/dtos/response/categories/category.response.dto';
import { CategoryValueObject } from '@/domain/value-objects/category.vo';

export class GetAdminCategoriesUseCase {
  constructor(private categoryRepository: CategoryRepository) {}

  async execute(): Promise<CategoryResponseDto[]> {
    const categories = await this.categoryRepository.getAll();
    const activeCategoryNames = categories.filter(c => c.isActive !== false).map(c => c.name);
    CategoryValueObject.setValidCategories(activeCategoryNames);
    return categories.map(c => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      description: c.description,
      image: c.image,
      isActive: c.isActive
    }));
  }
}
