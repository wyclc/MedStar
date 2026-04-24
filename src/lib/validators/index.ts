/**
 * Validate Taiwan mobile phone format: 09xxxxxxxx (10 digits)
 */
export function validateTaiwanMobilePhone(phone: string): boolean {
  return /^09\d{8}$/.test(phone);
}

/**
 * Validate price range: min <= max, both non-negative
 */
export function validatePriceRange(min: number | null, max: number | null): boolean {
  if (min === null && max === null) return true;
  if (min !== null && min < 0) return false;
  if (max !== null && max < 0) return false;
  if (min !== null && max !== null && min > max) return false;
  return true;
}

/**
 * Validate OTP format: 6 digits
 */
export function validateOtpFormat(otp: string): boolean {
  return /^\d{6}$/.test(otp);
}
