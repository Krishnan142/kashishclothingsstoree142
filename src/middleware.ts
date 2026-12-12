import { NextRequest, NextResponse } from 'next/server';

const ACCESS_COOKIE = 'ca_access_token';
const EXPIRES_COOKIE = 'ca_expires_at';
const REFRESH_COOKIE = 'ca_refresh_token';

function isProtectedAccountPath(pathname: string): boolean {
  return pathname === '/account' || pathname.startsWith('/account/orders/');
}

/**
 * Public origin for redirects.
 *
 * Shopify always returns to the registered callback URL, so account redirects
 * must use that same origin; otherwise state/PKCE cookies written on one host
 * are missing on the other and sign-in fails ("Sign-in was interrupted").
 * When no callback is registered fall back to the request headers — behind a
 * localhost tunnel (cloudflared, ngrok) the app receives `Host: localhost:3000`
 * with `X-Forwarded-Proto: https`, which would make the browser hit
 * `https://localhost:3000` and fail with `ERR_SSL_PROTOCOL_ERROR`.
 */
function getPublicOrigin(request: NextRequest): string {
  const configured = process.env.SHOPIFY_CUSTOMER_ACCOUNT_REDIRECT_URI?.trim();

  if (configured) {
    try {
      return new URL(configured).origin;
    } catch {
      // Invalid config; fall through to the request host.
    }
  }

  const host = request.headers.get('x-forwarded-host') || request.headers.get('host');
  const forwardedProto = request.headers.get('x-forwarded-proto');

  if (!host) {
    return request.nextUrl.origin;
  }

  const isLocal = /^(localhost|127\.0\.0\.1)(:|$)/i.test(host);
  const proto = forwardedProto || (isLocal ? 'http' : 'https');

  return `${proto}://${host}`;
}

function redirectTo(request: NextRequest, pathname: string, nextPath: string) {
  const url = new URL(pathname, getPublicOrigin(request));
  url.searchParams.set('next', nextPath);
  return NextResponse.redirect(url);
}

/**
 * Keep the account area behind a valid Shopify customer session. Checking here
 * (instead of only inside the page) lets Next answer with a real 307 redirect
 * before it starts streaming the layout, so unauthenticated visitors never see
 * a flash of the account shell.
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
