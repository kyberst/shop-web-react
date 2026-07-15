import { JSONSchemaType } from 'ajv';
import { CartItemResponseDto as CartItemDto } from '@/application/dtos/response/cart/cart-item.response.dto';

export const cartItemSchema: JSONSchemaType<CartItemDto> = {
  type: 'object',
  properties: {
    id: { type: 'string', minLength: 1 },
    name: { type: 'string', minLength: 1 },
    price: { type: 'number', minimum: 0.01 },
    quantity: { type: 'integer', minimum: 1, maximum: 10000 },
    moq: { type: 'integer', minimum: 1, maximum: 10000 }
  },
  required: ['id', 'name', 'price', 'quantity', 'moq'],
  additionalProperties: true
};
