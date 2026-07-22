import { Product } from './product.entity';
import { Category } from './category.entity';

export interface ProductState {
  products: Product[];
  categories: Category[];
  isLoading: boolean;
  setProducts: (products: Product[]) => void;
  setCategories: (categories: Category[]) => void;
  setIsLoading: (isLoading: boolean) => void;
  addProduct: (product: Product) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  addCategory: (category: Category) => void;
  updateCategory: (id: string, updatedFields: Partial<Omit<Category, 'id'>>) => void;
  deleteCategory: (id: string) => void;
}
