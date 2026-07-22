import { JSONSchemaType } from 'ajv';
import { UpdateProductRequestDto } from '@/application/dtos/request/products/update-product.request.dto';

export const updateProductSchema: JSONSchemaType<UpdateProductRequestDto> = {
  type: 'object',
  properties: {
    id: { type: 'string', minLength: 1 },
    name: { type: 'string', minLength: 3, maxLength: 150, nullable: true },
    description: { type: 'string', minLength: 5, maxLength: 1000, nullable: true },
    price: { type: 'number', minimum: 0.01, nullable: true },
    category: { type: 'string', minLength: 1, nullable: true },
    imageUrl: { type: 'string', minLength: 1, nullable: true },
    moq: { type: 'number', minimum: 1, maximum: 10000, nullable: true },
    supplierName: { type: 'string', nullable: true },
    supplierCountry: { type: 'string', minLength: 2, maxLength: 2, nullable: true },
    isTradeAssurance: { type: 'boolean', nullable: true },
    isVerified: { type: 'boolean', nullable: true },
    isActive: { type: 'boolean', nullable: true },
  },
  required: ['id'],
  additionalProperties: false,
};
