import type { DemoConsumerSession, DemoClinicSession, DemoSession, UserRole } from '@/types';

// DEMO ONLY — not a real auth mechanism

const SESSION_KEY = 'medstar_demo_session';
const SESSION_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes

export function setDemoSession(session: DemoSession): void {
  if (typeof window === 'undefined') return;
  const payload = { ...session, lastActivity: Date.now() };
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(payload));

  // Set cookie for middleware route gating
  if (session.role === 'consumer') {
    document.cookie = `medstar_demo_consumer=1; path=/; SameSite=Lax`;
    document.cookie = `medstar_demo_clinic=; path=/; max-age=0`;
  } else if (session.role === 'clinic') {
    document.cookie = `medstar_demo_clinic=${(session as DemoClinicSession).clinicId}; path=/; SameSite=Lax`;
    document.cookie = `medstar_demo_consumer=; path=/; max-age=0`;
  }
}

export function getDemoSession(): DemoSession | null {
  if (typeof window === 'undefined') return null;
  const raw = sessionStorage.getItem(SESSION_KEY);
  if (!raw) return null;

  try {
    const session = JSON.parse(raw) as DemoSession;
    // Check expiry
    if (Date.now() - session.lastActivity > SESSION_TIMEOUT_MS) {
      clearDemoSession();
      return null;
    }
    return session;
  } catch {
    return null;
  }
}

export function refreshDemoSession(): void {
  const session = getDemoSession();
  if (session) {
    setDemoSession(session);
  }
}

export function clearDemoSession(): void {
  if (typeof window === 'undefined') return;
  sessionStorage.removeItem(SESSION_KEY);
  document.cookie = 'medstar_demo_consumer=; path=/; max-age=0';
  document.cookie = 'medstar_demo_clinic=; path=/; max-age=0';
}

export function getDemoRole(): UserRole {
  const session = getDemoSession();
  if (!session) return 'guest';
  return session.role;
}

export function isSessionExpired(): boolean {
  if (typeof window === 'undefined') return true;
  const raw = sessionStorage.getItem(SESSION_KEY);
  if (!raw) return true;
  try {
    const session = JSON.parse(raw) as DemoSession;
    return Date.now() - session.lastActivity > SESSION_TIMEOUT_MS;
  } catch {
    return true;
  }
}

export function createConsumerSession(phone: string): void {
  const session: DemoConsumerSession = {
    role: 'consumer',
    userId: `user-demo-${phone}`,
    phone,
    lastActivity: Date.now(),
  };
  setDemoSession(session);
}

export function createClinicSession(clinicId: string, clinicName: string): void {
  const session: DemoClinicSession = {
    role: 'clinic',
    clinicId,
    clinicName,
    lastActivity: Date.now(),
  };
  setDemoSession(session);
}
