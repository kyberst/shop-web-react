import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ProductRepository } from '@/domain/repositories/product.repository';
import { SaveProductUseCase } from "@/application/use-cases/products/save-product.use-case";
import { AdminProductResponseDto as AdminProduct } from '@/application/dtos/response/products/admin-product.response.dto';
import { ValidatorService } from '@/shared/validation/validator.service';
import { CategoryValueObject } from '@/domain/value-objects/category.vo';

vi.mock('@/shared/validation/validator.service', () => ({
  ValidatorService: {
    validate: vi.fn(),
  },
}));

describe('SaveProductUseCase', () => {
  let mockProductRepository: any;
  let mockEventBus: any;
  let useCase: SaveProductUseCase;

  beforeEach(() => {
    CategoryValueObject.setValidCategories(['Electronics', 'Clothes']);
    mockProductRepository = {
      save: vi.fn(),
      update: vi.fn(),
      getById: vi.fn(),
    };
    mockEventBus = {
      publish: vi.fn(),
    };
    useCase = new SaveProductUseCase(mockProductRepository, mockEventBus);
    vi.clearAllMocks();
  });

  it('should save a new product and publish event', async () => {
    const newProductDto: any = { 
      name: 'Product 1', 
      description: 'Test description',
      price: 100, 
      category: 'Electronics', 
      imageUrl: 'test.jpg',
      moq: 1 
    };
    const savedProduct = { ...newProductDto, id: '1' };
    
    mockProductRepository.save.mockResolvedValue(savedProduct);

    const result = await useCase.execute(newProductDto);

    expect(mockProductRepository.save).toHaveBeenCalled();
    expect(mockEventBus.publish).toHaveBeenCalledWith(expect.objectContaining({
      type: 'PRODUCT_SAVED'
    }));
    expect(result).toEqual(savedProduct);
  });

  it('should update an existing product and publish event', async () => {
    const updateDto: any = { id: '1', name: 'Product Updated', price: 150 };
    const existingProduct = { 
      id: '1', 
      name: 'Product 1', 
      description: 'desc', 
      price: 100, 
      category: 'Electronics', 
      imageUrl: 'url',
      moq: 1
    };
    
    mockProductRepository.getById.mockResolvedValue(existingProduct);
    mockProductRepository.update.mockResolvedValue(undefined);

    const result = await useCase.execute(updateDto);

    expect(mockProductRepository.update).toHaveBeenCalled();
    expect(mockEventBus.publish).toHaveBeenCalledWith(expect.objectContaining({
      type: 'PRODUCT_SAVED'
    }));
    expect(result.name).toBe('Product Updated');
  });

  it('should throw if category is invalid', async () => {
    const product: any = { id: '1', name: 'P1', category: 'InvalidCategory' };
    (mockProductRepository.getById as any).mockResolvedValue({ id: '1', name: 'old', price: 10, category: 'Electronics', description: 'd', imageUrl: 'u' });
    
    await expect(useCase.execute(product)).rejects.toThrow('Invalid category: "InvalidCategory"');
  });

  it('should throw if moq is invalid', async () => {
    const product: any = { id: '1', name: 'P1', moq: 0 };
    (mockProductRepository.getById as any).mockResolvedValue({ id: '1', name: 'old', price: 10, category: 'Electronics', description: 'd', imageUrl: 'u' });
    
    await expect(useCase.execute(product)).rejects.toThrow('Product MOQ must be between 1 and 10000');
  });
});
