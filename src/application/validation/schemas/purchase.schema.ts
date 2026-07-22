import { JSONSchemaType } from 'ajv';
import { CheckoutRequestDto as CheckoutDto } from '@/application/dtos/request/billing/checkout.request.dto';

export const purchaseSchema: JSONSchemaType<CheckoutDto> = {
  type: 'object',
  properties: {
    id: { type: 'string', nullable: true },
    userId: { type: 'string', minLength: 1 },
    customer: { type: 'string', minLength: 1 },
    customerEmail: { type: 'string', format: 'email' },
    items: {
      type: 'array',
      minItems: 1,
      items: {
        type: 'object',
        properties: {
          productId: { type: 'string', minLength: 1 },
          name: { type: 'string', minLength: 1 },
          price: { type: 'number', minimum: 0.01 },
          quantity: { type: 'integer', minimum: 1, maximum: 10000 },
          imageUrl: { type: 'string', nullable: true },
          moq: { type: 'integer', minimum: 1, maximum: 10000, nullable: true }
        },
        required: ['productId', 'name', 'price', 'quantity']
      }
    },
    total: { type: 'number', minimum: 0 },
    shippingAddress: { type: 'string', minLength: 1 },
    currency: { type: 'string', minLength: 3, maxLength: 3, nullable: true }
  },
  required: ['userId', 'customer', 'customerEmail', 'items', 'total', 'shippingAddress'],
  additionalProperties: true
};
