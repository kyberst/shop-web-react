import { ProductRepository } from '@/domain/repositories/product.repository';
import { ProductQueryRequestDto } from '@/application/dtos/request/products/product-query.request.dto';
import { ProductEntity } from '@/domain/entities/product.entity';
import { PaginatedData } from '@/domain/entities/pagination.entity';
import { getAllProducts } from '@/infrastructure/methods/products/get-all';
import { getProductById } from '@/infrastructure/methods/products/get-by-id';
import { getProductsByCategory } from '@/infrastructure/methods/products/get-by-category';
import { getAdminProducts } from '@/infrastructure/methods/products/get-admin-products';
import { saveProduct } from '@/infrastructure/methods/products/save';
import { updateProduct } from '@/infrastructure/methods/products/update';
import { deleteProduct } from '@/infrastructure/methods/products/delete';
import { ProductMapper } from '@/infrastructure/mappers/product.mapper';

/**
 * Implementation of Product Repository using modular API functions
 */
export class ApiProductRepository implements ProductRepository {
  async getAll(options?: ProductQueryRequestDto): Promise<PaginatedData<ProductEntity>> {
    const rawData = await getAllProducts(options);
    return {
      items: ProductMapper.toDomainList(rawData.items),
      total: rawData.total,
      page: rawData.page,
      limit: rawData.limit,
    };
  }

  async getById(id: string): Promise<ProductEntity> {
    const rawProduct = await getProductById(id);
    return ProductMapper.toDomain(rawProduct);
  }

  async getByCategory(categoryId: string): Promise<ProductEntity[]> {
    const rawProducts = await getProductsByCategory(categoryId);
    return ProductMapper.toDomainList(rawProducts);
  }

  async getAdminProducts(options?: ProductQueryRequestDto): Promise<PaginatedData<ProductEntity>> {
    const rawData = await getAdminProducts(options);
    return {
      items: ProductMapper.toDomainList(rawData.items),
      total: rawData.total,
      page: rawData.page,
      limit: rawData.limit,
    };
  }

  async save(product: Partial<ProductEntity>): Promise<ProductEntity> {
    const rawResult = await saveProduct(product as any);
    return ProductMapper.toDomain(rawResult);
  }

  async update(id: string, product: Partial<ProductEntity>): Promise<void> {
    await updateProduct(id, product as any);
  }

  async delete(id: string): Promise<void> {
    await deleteProduct(id);
  }
}

