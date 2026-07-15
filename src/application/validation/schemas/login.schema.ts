import { JSONSchemaType } from 'ajv';
import { LoginRequestDto } from '@/application/dtos/request/auth/login.request.dto';

export const loginSchema: JSONSchemaType<LoginRequestDto> = {
  type: 'object',
  properties: {
    email: { type: 'string', format: 'email' },
    password: { type: 'string', minLength: 1, nullable: true },
  },
  required: ['email'],
  additionalProperties: false,
};
