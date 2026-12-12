import { NextRequest } from 'next/server';

type RequestLike = {
  headers: Headers;
  nextUrl?: { origin: string };
};

/**
 * Derive the canonical public origin for the current request.
 *
 * Prefers forwarded headers (Vercel/proxies/tunnels) so the origin matches what
 * the browser sees, then falls back to the request URL origin.
 */
export function getRequestOrigin(request: NextRequest | RequestLike): string {
  const forwardedHost = request.headers.get('x-forwarded-host');
  const host = forwardedHost?.split(',')[0]?.trim() || request.headers.get('host');

  if (host) {
    const forwardedProto = request.headers.get('x-forwarded-proto')?.split(',')[0]?.trim();
    const isLocal = /^(localhost|127\.0\.0\.1)(:|$)/i.test(host);
    const proto = forwardedProto || (isLocal ? 'http' : 'https');
    return `${proto}://${host}`;
  }

  return request.nextUrl?.origin || '';
}

export function getRequestOriginFromHeaders(h: Headers): string {
  return getRequestOrigin({ headers: h, nextUrl: { origin: '' } });
}

export function getAccountCallbackUrl(request: NextRequest | RequestLike): string {
  return `${getRequestOrigin(request).replace(/\/+$/, '')}/account/callback`;
}

export function getPostLogoutRedirectUrl(origin: string): string {
  return `${origin.replace(/\/+$/, '')}/`;
}