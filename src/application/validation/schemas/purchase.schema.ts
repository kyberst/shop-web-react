import { JSONSchemaType } from 'ajv';
import { CheckoutRequestDto as CheckoutDto } from '@/application/dtos/request/billing/checkout.request.dto';

export const purchaseSchema: JSONSchemaType<CheckoutDto> = {
  type: 'object',
  properties: {
    items: {
      type: 'array',
      minItems: 1,
      items: {
        type: 'object',
        properties: {
          id: { type: 'string', minLength: 1 },
          name: { type: 'string', minLength: 1 },
          price: { type: 'number', minimum: 0.01 },
          quantity: { type: 'integer', minimum: 1, maximum: 10000 },
          moq: { type: 'integer', minimum: 1, maximum: 10000 }
        },
        required: ['id', 'name', 'price', 'quantity', 'moq']
      }
    },
    currency: { type: 'string', minLength: 3, maxLength: 3, nullable: true }
  },
  required: ['items'],
  additionalProperties: true
};
