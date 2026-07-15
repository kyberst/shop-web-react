import { JSONSchemaType } from 'ajv';
import { ProductResponseDto as ProductDto } from '@/application/dtos/response/products/product.response.dto';

export const productSchema: JSONSchemaType<ProductDto> = {
  type: 'object',
  properties: {
    id: { type: 'string', minLength: 1 },
    name: { type: 'string', minLength: 3, maxLength: 150 },
    description: { type: 'string', minLength: 5, maxLength: 1000 },
    price: { type: 'number', minimum: 0.01 },
    category: { type: 'string', minLength: 1 },
    imageUrl: { type: 'string', minLength: 1 },
    rating: { type: 'number', minimum: 0, maximum: 5, nullable: true },
    moq: { type: 'number', minimum: 1, maximum: 10000, nullable: true },
    supplierName: { type: 'string', nullable: true },
    supplierCountry: { type: 'string', minLength: 2, maxLength: 2, nullable: true },
    isTradeAssurance: { type: 'boolean', nullable: true },
    isVerified: { type: 'boolean', nullable: true },
    tradeAssurance: { type: 'boolean', nullable: true },
    verifiedSupplier: { type: 'boolean', nullable: true },
    isActive: { type: 'boolean', nullable: true }
  },
  required: ['id', 'name', 'description', 'price', 'category', 'imageUrl'],
  additionalProperties: false
};
