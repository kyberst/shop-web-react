import { describe, it, expect } from 'vitest';
import { AppError } from '@/shared/errors/app-error';

describe('AppError', () => {
  it('should create an error with message and code', () => {
    const error = new AppError('Test message', 'TEST_CODE');
    expect(error.message).toBe('Test message');
    expect(error.code).toBe('TEST_CODE');
    expect(error).toBeInstanceOf(Error);
  });

  it('should have a default code if not provided', () => {
    const error = new AppError('Test message', 'DEFAULT_CODE');
    expect(error.code).toBe('DEFAULT_CODE');
  });
});
