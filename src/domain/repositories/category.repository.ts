import { Category } from '../entities/category.entity';

export abstract class CategoryRepository {
  abstract getAll(): Promise<Category[]>;
  abstract save(category: Partial<Category>): Promise<Category>;
  abstract update(id: string, name: string): Promise<void>;
  abstract delete(id: string): Promise<void>;
}
