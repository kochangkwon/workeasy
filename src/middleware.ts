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

  /**
   * NOTE
   * 현재 프로젝트는 Supabase를 `createBrowserClient`로 사용하고 있어 세션이 기본적으로 localStorage에 저장됩니다.
   * 따라서 middleware(서버)에서 쿠키 기반으로 인증을 강제하면, 로그인 후에도 항상 "미인증"으로 판단되어
   * /auth/login 으로 되돌아가는 문제가 발생합니다.
   *
   * 서버에서 라우트 보호가 필요해지면, @supabase/ssr 기반 쿠키 세션(서버/미들웨어) 구성을 먼저 도입해야 합니다.
   */

  // If has session token and on auth route, redirect to home
  if (sessionToken && isAuthRoute) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  // Allow access to all routes (client-side auth guards handle protection)
  if (!sessionToken && !isPublicRoute && !isAuthRoute) {
    return NextResponse.next();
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
