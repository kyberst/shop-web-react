import { ErrorObject } from 'ajv';

export function parseAjvErrors(errors: ErrorObject[] | null | undefined): Record<string, string> {
  if (!errors) return {};
  
  const result: Record<string, string> = {};
  
  errors.forEach(err => {
    const field = err.instancePath.replace('/', '') || (err.params as Record<string, string>).missingProperty || 'form';
    result[field] = err.message || 'Invalid value';
  });
  
  return result;
}

export function formatValidationErrors(
    errors: ErrorObject[], 
    t: (key: string, options?: any) => any, 
    messageKeyPrefix: string
): Record<string, string> {
  const result: Record<string, string> = {};
  errors.forEach(err => {
    const field = err.instancePath.replace('/', '') || (err.params as Record<string, string>).missingProperty || 'form';
    const messageKey = `${messageKeyPrefix}.${field}.${err.keyword}`;
    result[field] = t(messageKey, { defaultValue: err.message || 'Invalid value' });
  });
  return result;
}
