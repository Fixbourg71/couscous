import { auth } from '@/auth';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export default auth((req) => {
  const { nextUrl } = req;
  const isLoggedIn = !!req.auth;
  const userRole = req.auth?.user?.role;

  const isPublicRoute = 
    nextUrl.pathname === '/' ||
    nextUrl.pathname.startsWith('/services') ||
    nextUrl.pathname.startsWith('/pricing') ||
    nextUrl.pathname.startsWith('/booking') ||
    nextUrl.pathname.startsWith('/faq') ||
    nextUrl.pathname.startsWith('/contact') ||
    nextUrl.pathname.startsWith('/privacy') ||
    nextUrl.pathname.startsWith('/terms') ||
    nextUrl.pathname.startsWith('/verify') ||
    nextUrl.pathname.startsWith('/login') ||
    nextUrl.pathname.startsWith('/api/auth');

  const isBackofficeRoute = nextUrl.pathname.startsWith('/backoffice');
  const isClientPortalRoute = nextUrl.pathname.startsWith('/portal');

  // Allow public routes
  if (isPublicRoute) {
    return NextResponse.next();
  }

  // Redirect to login if not authenticated
  if (!isLoggedIn) {
    return NextResponse.redirect(new URL('/login', nextUrl));
  }

  // Check backoffice access
  if (isBackofficeRoute) {
    const allowedRoles = ['ADMIN', 'MANAGER', 'TECHNICIAN', 'RECEPTION', 'ACCOUNTANT'];
    if (!allowedRoles.includes(userRole || '')) {
      return NextResponse.redirect(new URL('/portal', nextUrl));
    }
  }

  // Check client portal access
  if (isClientPortalRoute) {
    if (userRole !== 'CLIENT') {
      return NextResponse.redirect(new URL('/backoffice', nextUrl));
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: ['/((?!.+\\.[\\w]+$|_next).*)', '/', '/(api|trpc)(.*)'],
};
