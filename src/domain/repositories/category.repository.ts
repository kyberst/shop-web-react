import { Category } from '@/domain/entities/category.entity';

export abstract class CategoryRepository {
  abstract getAll(): Promise<Category[]>;
  abstract getById(id: string): Promise<Category>;
  abstract save(category: Partial<Category>): Promise<Category>;
  abstract update(id: string, data: Partial<Category>): Promise<void>;
  abstract delete(id: string): Promise<void>;
}
