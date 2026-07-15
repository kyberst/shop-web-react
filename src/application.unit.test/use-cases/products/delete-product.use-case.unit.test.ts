import { describe, it, expect, vi } from 'vitest';
import { DeleteProductUseCase } from '../../../application/use-cases/products/delete-product.use-case';
import { ProductRepository } from '@/domain/repositories/product.repository';

describe('DeleteProductUseCase', () => {
  it('should delete a product by id using repository', async () => {
    const mockProductRepository = {
      delete: vi.fn().mockResolvedValue(undefined),
    } as unknown as ProductRepository;

    const useCase = new DeleteProductUseCase(mockProductRepository);

    await useCase.execute('1');

    expect(mockProductRepository.delete).toHaveBeenCalledWith('1');
  });
});
