import { ajv } from './ajv-instance';
import { AppError } from '@/shared/errors/app-error';
import { checkPasswordStrength, PasswordStrengthResult } from './password-strength';
import { AnySchema, ValidateFunction } from 'ajv';

const compileCache = new Map<AnySchema, ValidateFunction>();

export class ValidatorService {
  /**
   * Generically validate any data against a given AJV schema.
   */
  static validate<T>(schema: AnySchema, data: unknown): asserts data is T {
    let validateFn = compileCache.get(schema);
    if (!validateFn) {
      validateFn = ajv.compile(schema);
      compileCache.set(schema, validateFn);
    }
    const valid = validateFn(data);
    
    if (!valid) {
      const errorMsg = validateFn.errors?.map(err => {
        const field = err.instancePath.replace('/', '') || 'field';
        return `${field}: ${err.message}`;
      }).join(', ') || 'Validation error';
      
      throw new AppError(errorMsg, 'VALIDATION_ERROR', undefined, validateFn.errors);
    }
  }

  /**
   * Evaluates a password's strength and checks OWASP compliance.
   */
  static checkPasswordStrength(password: string, email?: string): PasswordStrengthResult {
    return checkPasswordStrength(password, email);
  }
}
