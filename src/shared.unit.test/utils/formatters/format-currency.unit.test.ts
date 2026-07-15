import { describe, it, expect } from 'vitest';
import { formatCurrency } from '@/shared/utils/formatters/format-currency';

describe('formatCurrency', () => {
  it('should format numbers to USD format', () => {
    expect(formatCurrency(1234.5)).toBe('$1,234.50');
    expect(formatCurrency(0)).toBe('$0.00');
    expect(formatCurrency(1000000)).toBe('$1,000,000.00');
  });

  it('should handle negative numbers', () => {
    expect(formatCurrency(-50)).toBe('-$50.00');
  });
});
