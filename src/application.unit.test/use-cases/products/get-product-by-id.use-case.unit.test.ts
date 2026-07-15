import { describe, it, expect, vi } from 'vitest';
import { GetProductByIdUseCase } from '../../../application/use-cases/products/get-product-by-id.use-case';
import { ProductRepository } from '@/domain/repositories/product.repository';
import { mockProduct } from '../../../../../tests/fixtures/product.fixture';

describe('GetProductByIdUseCase', () => {
  it('should get a product by id from repository', async () => {
    const mockProductRepository = {
      getById: vi.fn().mockResolvedValue(mockProduct),
    } as unknown as ProductRepository;

    const useCase = new GetProductByIdUseCase(mockProductRepository);

    const result = await useCase.execute(mockProduct.id);

    expect(mockProductRepository.getById).toHaveBeenCalledWith(mockProduct.id);
    expect(result).toEqual(mockProduct);
  });
});
