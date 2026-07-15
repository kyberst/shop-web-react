import { Category } from '@/infrastructure/store/product.store';

export interface ICategoryRepository {
  getAll(): Promise<Category[]>;
  save(category: Partial<Category>): Promise<Category>;
  update(id: string, name: string): Promise<void>;
  delete(id: string): Promise<void>;
}
