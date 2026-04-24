import type { AppointmentStatus, Treatment } from '@/types';

export function getAllowedTransitions(currentStatus: AppointmentStatus): AppointmentStatus[] {
  switch (currentStatus) {
    case 'PENDING': return ['CONFIRMED', 'NEEDS_INFO', 'CANCELLED'];
    case 'NEEDS_INFO': return ['CONFIRMED', 'CANCELLED'];
    case 'CONFIRMED': return ['COMPLETED', 'NO_SHOW'];
    default: return []; // COMPLETED, CANCELLED, NO_SHOW are terminal
  }
}

export function validateTreatment(treatment: Pick<Treatment, 'isInvasive' | 'directBookingEnabled'>): { valid: boolean; error?: string } {
  if (treatment.isInvasive && treatment.directBookingEnabled) {
    return { valid: false, error: '基於醫療法規與安全，當療程設定為「侵入性」時，不允許消費者「直接預約」，只能由專員人工回覆確認。系統已自動關閉直接預約。' };
  }
  return { valid: true };
}
