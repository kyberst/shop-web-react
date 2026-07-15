import { describe, it, expect } from 'vitest';
import { formatNumber } from '@/shared/utils/formatters/format-number';

describe('formatNumber', () => {
  it('should format numbers with standard localization', () => {
    expect(formatNumber(1234567.89)).toBe('1,234,567.89');
    expect(formatNumber(0)).toBe('0');
  });
});
