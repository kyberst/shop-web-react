import { getAllProducts } from './get-all';
import { ProductResponseDto as Product } from '@/application/dtos/response/products/product.response.dto';

export async function getProductsByCategory(categoryId: string): Promise<Product[]> {
  const res = await getAllProducts({ category: categoryId });
  return res.items;
}
