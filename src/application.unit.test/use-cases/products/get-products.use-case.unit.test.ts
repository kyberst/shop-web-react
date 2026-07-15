import { describe, it, expect, vi } from 'vitest';
import { GetProductsUseCase } from '../../../application/use-cases/products/get-products.use-case';
import { ProductRepository } from '@/domain/repositories/product.repository';
import { mockProductsList } from '../../../../../tests/fixtures/product.fixture';
import { mockPaginatedData } from '../../../../../tests/fixtures/pagination.fixture';

describe('GetProductsUseCase', () => {
  it('should get all products from repository', async () => {
    // Arrange
    const paginatedProducts = mockPaginatedData(mockProductsList);

    const mockProductRepository = {
      getAll: vi.fn().mockResolvedValue(paginatedProducts),
    } as unknown as ProductRepository;

    const useCase = new GetProductsUseCase(mockProductRepository);

    // Act
    const result = await useCase.execute();

    // Assert
    expect(mockProductRepository.getAll).toHaveBeenCalledTimes(1);
    expect(result).toEqual(paginatedProducts);
  });
});
