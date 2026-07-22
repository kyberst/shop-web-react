import { JSONSchemaType } from 'ajv';
import { CreateCategoryRequestDto } from '@/application/dtos/request/categories/create-category.request.dto';

export const createCategorySchema: JSONSchemaType<CreateCategoryRequestDto> = {
  type: 'object',
  properties: {
    name: { type: 'string', minLength: 3, maxLength: 50 },
  },
  required: ['name'],
  additionalProperties: false,
};

