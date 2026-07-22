import { JSONSchemaType } from 'ajv';
import { UpdateCategoryRequestDto } from '@/application/dtos/request/categories/update-category.request.dto';

export const updateCategorySchema: JSONSchemaType<UpdateCategoryRequestDto> = {
  type: 'object',
  properties: {
    id: { type: 'string', minLength: 1 },
    name: { type: 'string', minLength: 3, maxLength: 50, nullable: true },
    isActive: { type: 'boolean', nullable: true },
  },
  required: ['id'],
  additionalProperties: false,
};
