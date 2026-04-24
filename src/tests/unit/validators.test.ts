import { describe, it, expect } from 'vitest';
import { validateTaiwanMobilePhone, validatePriceRange, validateOtpFormat } from '@/lib/validators';

describe('validateTaiwanMobilePhone', () => {
  it('should accept valid phone 0912345678', () => {
    expect(validateTaiwanMobilePhone('0912345678')).toBe(true);
  });

  it('should accept valid phone 0900000000', () => {
    expect(validateTaiwanMobilePhone('0900000000')).toBe(true);
  });

  it('should reject phone without leading 09', () => {
    expect(validateTaiwanMobilePhone('0812345678')).toBe(false);
  });

  it('should reject phone with wrong length', () => {
    expect(validateTaiwanMobilePhone('091234567')).toBe(false);
    expect(validateTaiwanMobilePhone('09123456789')).toBe(false);
  });

  it('should reject non-numeric', () => {
    expect(validateTaiwanMobilePhone('09abcdefgh')).toBe(false);
  });

  it('should reject empty string', () => {
    expect(validateTaiwanMobilePhone('')).toBe(false);
  });
});

describe('validatePriceRange', () => {
  it('should accept valid range', () => {
    expect(validatePriceRange(1000, 5000)).toBe(true);
  });

  it('should accept equal min and max', () => {
    expect(validatePriceRange(3000, 3000)).toBe(true);
  });

  it('should accept null values', () => {
    expect(validatePriceRange(null, null)).toBe(true);
    expect(validatePriceRange(null, 5000)).toBe(true);
    expect(validatePriceRange(1000, null)).toBe(true);
  });

  it('should reject min > max', () => {
    expect(validatePriceRange(5000, 1000)).toBe(false);
  });

  it('should reject negative values', () => {
    expect(validatePriceRange(-1, 5000)).toBe(false);
    expect(validatePriceRange(1000, -1)).toBe(false);
  });
});

describe('validateOtpFormat', () => {
  it('should accept 6-digit OTP', () => {
    expect(validateOtpFormat('123456')).toBe(true);
  });

  it('should reject wrong length', () => {
    expect(validateOtpFormat('12345')).toBe(false);
    expect(validateOtpFormat('1234567')).toBe(false);
  });

  it('should reject non-numeric', () => {
    expect(validateOtpFormat('abcdef')).toBe(false);
  });
});
