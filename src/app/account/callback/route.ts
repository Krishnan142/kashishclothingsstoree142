import { getCanonicalOrigin } from '@/lib/customer-account/config';
import { exchangeAuthorizationCode } from '@/lib/customer-account/oauth';
import {
  OAUTH_REDIRECT_COOKIE,
  OAUTH_RETURN_COOKIE,
  OAUTH_STATE_COOKIE,
  OAUTH_VERIFIER_COOKIE,
  applyCustomerAccountSession,
  clearOAuthSessionCookies,
  safeReturnPath
} from '@/lib/customer-account/session';
import { updateCartBuyerIdentity } from '@/lib/shopify';
import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const loginError = (origin: string, code: string) => {
  const url = new URL('/account/login', origin);
  url.searchParams.set('error', code);
  return NextResponse.redirect(url);
};

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const error = url.searchParams.get('error');

  // Do not use `request.url` here: behind a tunnel the app sees
  // `https://localhost:3000`, which would send the browser to a TLS port that
  // isn't listening. The canonical origin is the registered callback origin.
  const origin = getCanonicalOrigin(url.origin) || url.origin;

  const cookieStore = cookies();
  const expectedState = cookieStore.get(OAUTH_STATE_COOKIE)?.value;
  const verifier = cookieStore.get(OAUTH_VERIFIER_COOKIE)?.value;
  const redirectUri = cookieStore.get(OAUTH_REDIRECT_COOKIE)?.value;
  const returnTo = safeReturnPath(cookieStore.get(OAUTH_RETURN_COOKIE)?.value);

  if (error) {
    const response = loginError(origin, error === 'access_denied' ? 'access-denied' : 'sign-in-failed');
    clearOAuthSessionCookies(response.cookies);
    return response;
  }

  if (!code || !state || !expectedState || state !== expectedState) {
    const response = loginError(origin, 'invalid-state');
    clearOAuthSessionCookies(response.cookies);
    return response;
  }

  if (!verifier || !redirectUri) {
    const response = loginError(origin, 'sign-in-failed');
    clearOAuthSessionCookies(response.cookies);
    return response;
  }

  try {
    const tokens = await exchangeAuthorizationCode({ code, verifier, redirectUri });

    const response = NextResponse.redirect(new URL(returnTo, origin));
    applyCustomerAccountSession(response.cookies, tokens);
    clearOAuthSessionCookies(response.cookies);

    // Link the cart so the checkout (and resulting order) is attached to this
    // customer. Checkout can still match a guest order by email if this fails.
    const cartId = request.cookies.get('cartId')?.value;

    if (cartId) {
      try {
        await updateCartBuyerIdentity(cartId, tokens.access_token);
      } catch {
        // Not critical.
      }
    }

    return response;
  } catch (err) {
    console.error('Customer account callback failed', err);
    const response = loginError(origin, 'sign-in-failed');
    clearOAuthSessionCookies(response.cookies);
    return response;
  }
}
