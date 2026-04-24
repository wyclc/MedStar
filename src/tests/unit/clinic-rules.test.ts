import { describe, it, expect } from 'vitest';
import { getAllowedTransitions, validateTreatment } from '../../lib/clinic/rules';

describe('Clinic Business Rules', () => {
  describe('getAllowedTransitions()', () => {
    it('should allow PENDING to go to CONFIRMED, NEEDS_INFO, CANCELLED', () => {
      expect(getAllowedTransitions('PENDING')).toEqual(['CONFIRMED', 'NEEDS_INFO', 'CANCELLED']);
    });

    it('should allow NEEDS_INFO to go to CONFIRMED, CANCELLED', () => {
      expect(getAllowedTransitions('NEEDS_INFO')).toEqual(['CONFIRMED', 'CANCELLED']);
    });

    it('should allow CONFIRMED to go to COMPLETED, NO_SHOW', () => {
      expect(getAllowedTransitions('CONFIRMED')).toEqual(['COMPLETED', 'NO_SHOW']);
    });

    it('should not allow terminal states to transition', () => {
      expect(getAllowedTransitions('COMPLETED')).toEqual([]);
      expect(getAllowedTransitions('CANCELLED')).toEqual([]);
      expect(getAllowedTransitions('NO_SHOW')).toEqual([]);
    });
  });

  describe('validateTreatment()', () => {
    it('should pass non-invasive local check', () => {
      expect(validateTreatment({ isInvasive: false, directBookingEnabled: true }).valid).toBe(true);
      expect(validateTreatment({ isInvasive: false, directBookingEnabled: false }).valid).toBe(true);
    });

    it('should block invasive treatments from having direct booking', () => {
      const result = validateTreatment({ isInvasive: true, directBookingEnabled: true });
      expect(result.valid).toBe(false);
      expect(result.error).toContain('不允許消費者「直接預約」');
    });

    it('should pass invasive treatments without direct booking', () => {
      expect(validateTreatment({ isInvasive: true, directBookingEnabled: false }).valid).toBe(true);
    });
  });
});
