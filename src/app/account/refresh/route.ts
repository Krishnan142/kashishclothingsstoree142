import { getRequestOrigin } from '@/lib/customer-account/origin';
import { refreshCustomerAccountToken } from '@/lib/customer-account/oauth';
import {
  applyCustomerAccountSession,
  clearCustomerAccountSessionCookies,
  getCustomerAccountSession,
  isSecureOrigin,
  safeReturnPath
} from '@/lib/customer-account/session';
import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const next = safeReturnPath(url.searchParams.get('next'));
  const session = getCustomerAccountSession();

  const origin = getRequestOrigin(request);
  const secure = isSecureOrigin(origin);

  if (!session?.refreshToken) {
    const loginUrl = new URL('/account/login', origin);
    loginUrl.searchParams.set('next', next);
    const response = NextResponse.redirect(loginUrl);
    clearCustomerAccountSessionCookies(response.cookies);
    return response;
  }

  try {
    const tokens = await refreshCustomerAccountToken(session.refreshToken);

    const response = NextResponse.redirect(new URL(next, origin));
    applyCustomerAccountSession(response.cookies, tokens, { secure });
    return response;
  } catch (err) {
    console.error('Customer account token refresh failed', err);
    const loginUrl = new URL('/account/login', origin);
    loginUrl.searchParams.set('error', 'session-expired');
    loginUrl.searchParams.set('next', next);
    const response = NextResponse.redirect(loginUrl);
    clearCustomerAccountSessionCookies(response.cookies);
    return response;
  }
}