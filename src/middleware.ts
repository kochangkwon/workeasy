import { type NextRequest, NextResponse } from 'next/server';

const PUBLIC_ROUTES = ['/auth/login', '/auth/signup', '/auth/forgot-password'];
const AUTH_ROUTES = '/auth';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Get session token from cookies
  const sessionToken = request.cookies.get('sb-access-token')?.value;

  // Check if route is public
  const isPublicRoute = PUBLIC_ROUTES.includes(pathname);
  const isAuthRoute = pathname.startsWith(AUTH_ROUTES);

  // If no session token and not on public route, redirect to login
  if (!sessionToken && !isPublicRoute && !isAuthRoute) {
    const loginUrl = new URL('/auth/login', request.url);
    loginUrl.searchParams.set('redirectedFrom', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // If has session token and on auth route, redirect to home
  if (sessionToken && isAuthRoute) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
