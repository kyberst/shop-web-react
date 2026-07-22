import { describe, it, expect, vi } from 'vitest';
import { DeleteProductUseCase } from '@/application/use-cases/products/delete-product.use-case';
import { ProductRepository } from '@/domain/repositories/product.repository';

describe('DeleteProductUseCase', () => {
  it('should delete a product and publish event', async () => {
    const mockProductRepository = {
      delete: vi.fn().mockResolvedValue(undefined),
    } as any;
    const mockEventBus = {
      publish: vi.fn(),
    } as any;

    const useCase = new DeleteProductUseCase(mockProductRepository, mockEventBus);

    await useCase.execute('1');

    expect(mockProductRepository.delete).toHaveBeenCalledWith('1');
    expect(mockEventBus.publish).toHaveBeenCalledWith(expect.objectContaining({
      type: 'PRODUCT_DELETED',
      payload: { id: '1' }
    }));
  });
});
