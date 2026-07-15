import { CategoryRepository } from '@/domain/repositories/category.repository';
import { Category } from '@/domain/entities/category.entity';
import { getAllCategories } from '@/infrastructure/methods/categories/get-all';
import { saveCategory } from '@/infrastructure/methods/categories/save';
import { updateCategory } from '@/infrastructure/methods/categories/update';
import { deleteCategory } from '@/infrastructure/methods/categories/delete';
import { CategoryMapper } from '../mappers/category.mapper';

/**
 * Implementation of Category Repository using modular API functions
 */
export class ApiCategoryRepository implements CategoryRepository {
  async getAll(): Promise<Category[]> {
    const dtos = await getAllCategories();
    return dtos.map(CategoryMapper.toDomain);
  }

  async save(category: Partial<Category>): Promise<Category> {
    const dto = await saveCategory(category as any);
    return CategoryMapper.toDomain(dto);
  }

  async update(id: string, name: string): Promise<void> {
    await updateCategory(id, name);
  }

  async delete(id: string): Promise<void> {
    await deleteCategory(id);
  }
}
