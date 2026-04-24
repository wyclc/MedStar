import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// DEMO ONLY — Route protection using demo cookies
// This is NOT a real auth mechanism

const CONSUMER_PROTECTED_ROUTES = [
  '/ai',
  '/my',
  '/booking',
];

const CLINIC_PROTECTED_ROUTES = [
  '/clinic',
];

// Routes that need consumer login but use dynamic segments
function isConsumerProtectedRoute(pathname: string): boolean {
  if (CONSUMER_PROTECTED_ROUTES.some((route) => pathname.startsWith(route))) {
    return true;
  }
  // /clinics/[clinicId]/chat requires consumer login
  if (/^\/clinics\/[^/]+\/chat/.test(pathname)) {
    return true;
  }
  return false;
}

function isClinicProtectedRoute(pathname: string): boolean {
  if (pathname.startsWith('/clinic/login')) return false;
  return CLINIC_PROTECTED_ROUTES.some((route) => 
    pathname === route || pathname.startsWith(`${route}/`)
  );
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasConsumerSession = request.cookies.get('medstar_demo_consumer')?.value === '1';
  const hasClinicSession = !!request.cookies.get('medstar_demo_clinic')?.value;

  // Consumer protected routes
  if (isConsumerProtectedRoute(pathname) && !hasConsumerSession) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('next', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Clinic protected routes
  if (isClinicProtectedRoute(pathname) && !hasClinicSession) {
    const loginUrl = new URL('/clinic/login', request.url);
    loginUrl.searchParams.set('next', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Prevent consumer from accessing clinic routes
  if (isClinicProtectedRoute(pathname) && hasConsumerSession && !hasClinicSession) {
    return NextResponse.redirect(new URL('/clinic/login', request.url));
  }

  // Prevent clinic from accessing consumer protected routes
  if (isConsumerProtectedRoute(pathname) && hasClinicSession && !hasConsumerSession) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Match all routes except static files and API
    '/((?!_next/static|_next/image|favicon.ico|mock/).*)',
  ],
};
