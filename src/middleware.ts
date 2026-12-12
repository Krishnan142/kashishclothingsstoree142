import { NextRequest, NextResponse } from 'next/server';
import { getRequestOrigin } from '@/lib/customer-account/origin';

const ACCESS_COOKIE = 'ca_access_token';
const EXPIRES_COOKIE = 'ca_expires_at';
const REFRESH_COOKIE = 'ca_refresh_token';

function isProtectedAccountPath(pathname: string): boolean {
  return pathname === '/account' || pathname.startsWith('/account/orders/');
}

function redirectTo(request: NextRequest, pathname: string, nextPath: string) {
  const origin = getRequestOrigin(request);
  const url = new URL(pathname, origin);
  url.searchParams.set('next', nextPath);
  return NextResponse.redirect(url);
}

/**
 * Keep the account area behind a valid Shopify customer session.
 */
export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (!isProtectedAccountPath(pathname)) {
    return NextResponse.next();
  }

  const accessToken = request.cookies.get(ACCESS_COOKIE)?.value;
  const expiresAt = Number(request.cookies.get(EXPIRES_COOKIE)?.value || 0);
  const refreshToken = request.cookies.get(REFRESH_COOKIE)?.value;
  const nextPath = `${pathname}${search}`;

  if (!accessToken) {
    return redirectTo(request, '/account/login', nextPath);
  }

  // Refresh a little early so the token never expires halfway through a query.
  if (!expiresAt || expiresAt <= Date.now() + 30_000) {
    return refreshToken
      ? redirectTo(request, '/account/refresh', nextPath)
      : redirectTo(request, '/account/login', nextPath);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/account', '/account/orders/:path*']
};