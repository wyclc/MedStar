import { describe, it, expect } from 'vitest';
import { formatPriceRange, formatDate } from '@/lib/formatters';

describe('formatPriceRange', () => {
  it('should format range with min and max', () => {
    expect(formatPriceRange(15000, 35000)).toBe('NT$15,000 - 35,000');
  });

  it('should format range with only min', () => {
    expect(formatPriceRange(10000, null)).toBe('NT$10,000 起');
  });

  it('should format range with only max', () => {
    expect(formatPriceRange(null, 50000)).toBe('最高 NT$50,000');
  });

  it('should show placeholder for null range', () => {
    expect(formatPriceRange(null, null)).toBe('需評估後報價');
  });
});

describe('formatDate', () => {
  it('should format date string', () => {
    const result = formatDate('2026-04-18');
    expect(result).toContain('2026');
    expect(result).toContain('4');
    expect(result).toContain('18');
  });
});
