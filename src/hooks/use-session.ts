'use client';

import { useEffect, useCallback } from 'react';
import { getDemoSession, clearDemoSession, refreshDemoSession } from '@/lib/demo-session';
import type { UserRole, DemoSession } from '@/types';

/**
 * Client-side hydration guard hook.
 * Validates session on mount and refreshes activity timestamp.
 * Redirects to login if session is invalid or expired.
 */
export function useSessionGuard(requiredRole: UserRole): {
  session: DemoSession | null;
  isAuthenticated: boolean;
} {
  const session = typeof window !== 'undefined' ? getDemoSession() : null;
  const isAuthenticated = session?.role === requiredRole;

  const handleActivity = useCallback(() => {
    if (session) {
      refreshDemoSession();
    }
  }, [session]);

  useEffect(() => {
    // Check session on mount
    if (!isAuthenticated && typeof window !== 'undefined') {
      const currentPath = window.location.pathname;
      if (requiredRole === 'consumer') {
        window.location.href = `/login?next=${encodeURIComponent(currentPath)}`;
      } else if (requiredRole === 'clinic') {
        window.location.href = `/clinic/login?next=${encodeURIComponent(currentPath)}`;
      }
    }

    // Listen for activity to refresh session
    if (isAuthenticated) {
      window.addEventListener('click', handleActivity);
      window.addEventListener('keydown', handleActivity);
      return () => {
        window.removeEventListener('click', handleActivity);
        window.removeEventListener('keydown', handleActivity);
      };
    }
  }, [isAuthenticated, requiredRole, handleActivity]);

  return { session, isAuthenticated };
}

/**
 * Hook to get current session without guard behavior.
 */
export function useDemoSession(): DemoSession | null {
  if (typeof window === 'undefined') return null;
  return getDemoSession();
}

/**
 * Hook to handle logout.
 */
export function useLogout() {
  return useCallback(() => {
    clearDemoSession();
    window.location.href = '/';
  }, []);
}
