import type { ClinicAccount } from '@/types';

// DEMO ONLY — not a real auth mechanism
export const demoCredentials: ClinicAccount[] = [
  { clinicId: 'clinic-001', account: 'clinic001', password: 'demo1234', clinicName: '星光美學診所' },
  { clinicId: 'clinic-002', account: 'clinic002', password: 'demo1234', clinicName: '璀璨時光醫美' },
  { clinicId: 'clinic-003', account: 'clinic003', password: 'demo1234', clinicName: '淨妍美學中心' },
  { clinicId: 'clinic-004', account: 'clinic004', password: 'demo1234', clinicName: '美麗境界皮膚科' },
  { clinicId: 'clinic-005', account: 'clinic005', password: 'demo1234', clinicName: '雅致整形外科' },
  { clinicId: 'clinic-006', account: 'clinic006', password: 'demo1234', clinicName: '悅顏醫美診所' },
];

// DEMO ONLY — fixed OTP code
export const DEMO_OTP_CODE = '123456';

// Failure flags for demo testing
export const failureFlags = {
  FORCE_LOGIN_FAIL: process.env.NEXT_PUBLIC_FORCE_LOGIN_FAIL === 'true',
  FORCE_BOOKING_FAIL: process.env.NEXT_PUBLIC_FORCE_BOOKING_FAIL === 'true',
  FORCE_CHAT_FAIL: process.env.NEXT_PUBLIC_FORCE_CHAT_FAIL === 'true',
  FORCE_SAVE_FAIL: process.env.NEXT_PUBLIC_FORCE_SAVE_FAIL === 'true',
};
