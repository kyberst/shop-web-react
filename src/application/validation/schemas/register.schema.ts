import { JSONSchemaType } from 'ajv';
import { RegisterRequestDto } from '@/application/dtos/request/auth/register.request.dto';

export const registerSchema: JSONSchemaType<RegisterRequestDto> = {
  type: 'object',
  properties: {
    name: { type: 'string', minLength: 2 },
    email: { type: 'string', format: 'email' },
    password: { type: 'string', minLength: 8, nullable: true },
  },
  required: ['name', 'email'],
  additionalProperties: false,
};
