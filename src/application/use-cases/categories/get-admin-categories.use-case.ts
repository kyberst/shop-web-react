import { CategoryRepository } from '@/domain/repositories/category.repository';
import { CategoryResponseDto } from '@/application/dtos/response/categories/category.response.dto';

export class GetAdminCategoriesUseCase {
  constructor(private categoryRepository: CategoryRepository) {}

  async execute(): Promise<CategoryResponseDto[]> {
    const categories = await this.categoryRepository.getAll();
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
