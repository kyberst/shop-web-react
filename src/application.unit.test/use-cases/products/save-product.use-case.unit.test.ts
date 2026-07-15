import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ProductRepository } from '@/domain/repositories/product.repository';
import { SaveProductUseCase } from "@/application/use-cases/products/save-product.use-case";
import { AdminProductResponseDto as AdminProduct } from '@/application/dtos/response/products/admin-product.response.dto';
import { ValidatorService } from '@/shared/validation/validator.service';

vi.mock('@/shared/validation/validator.service', () => ({
  ValidatorService: {
    validate: vi.fn(),
  },
}));

describe('SaveProductUseCase', () => {
  let mockProductRepository: ProductRepository & ProductRepository;
  let useCase: SaveProductUseCase;

  beforeEach(() => {
    mockProductRepository = {
      save: vi.fn(),
      update: vi.fn(),
    } as unknown as ProductRepository & ProductRepository;
    useCase = new SaveProductUseCase(mockProductRepository, mockProductRepository);
    vi.clearAllMocks();
  });

  it('should save a new product using repository', async () => {
    const newProduct: Partial<AdminProduct> = { name: 'Product 1', price: 100, category: 'Electronics', moq: 1 };
    const savedProduct = { ...newProduct, id: '1' } as AdminProduct;
    
    (mockProductRepository.save as any).mockResolvedValue(savedProduct);

    const result = await useCase.execute(newProduct);

    expect(ValidatorService.validate).toHaveBeenCalled();
    expect(mockProductRepository.save).toHaveBeenCalledWith(newProduct);
    expect(result).toEqual(savedProduct);
  });

  it('should update an existing product using repository', async () => {
    const existingProduct: Partial<AdminProduct> = { id: '1', name: 'Product 1', price: 150 };
    
    (mockProductRepository.update as any).mockResolvedValue(undefined);

    const result = await useCase.execute(existingProduct);

    expect(mockProductRepository.update).toHaveBeenCalledWith('1', existingProduct);
    expect(result).toEqual(existingProduct);
  });

  it('should throw if category is invalid', async () => {
    const product: Partial<AdminProduct> = { id: '1', name: 'P1', category: 'InvalidCategory' };
    
    await expect(useCase.execute(product)).rejects.toThrow('Invalid category: "InvalidCategory"');
  });

  it('should throw if moq is invalid', async () => {
    const product: Partial<AdminProduct> = { id: '1', name: 'P1', moq: 0 };
    
    await expect(useCase.execute(product)).rejects.toThrow('Product MOQ must be between 1 and 10000');
  });
});
