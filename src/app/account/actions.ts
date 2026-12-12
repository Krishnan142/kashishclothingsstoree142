'use server';

import { getAccountCallbackUrl, getRequestOrigin } from '@/lib/customer-account/origin';
import { isCustomerAccountsConfigured } from '@/lib/customer-account/config';
import {
  buildAuthorizeUrl,
  buildLogoutUrl,
  revokeCustomerAccountToken
} from '@/lib/customer-account/oauth';
import {
  OAUTH_RETURN_COOKIE,
  OAUTH_STATE_COOKIE,
  OAUTH_VERIFIER_COOKIE,
  clearCustomerAccountSession,
  getCustomerAccountSession,
  isSecureOrigin,
  oauthCookieOptions,
  safeReturnPath
} from '@/lib/customer-account/session';
import { clearCartBuyerIdentity } from '@/lib/shopify';
import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';

function requestFromHeaders() {
  const h = headers();
  return {
    headers: h,
    nextUrl: { origin: '' }
  } as any;
}

/**
 * Send the customer to Shopify's hosted, passwordless sign-in. Shopify emails a
 * one-time code and redirects back to /account/callback with an auth code.
 */
export async function startLoginAction(formData: FormData): Promise<void> {
  const returnTo = safeReturnPath(String(formData.get('next') || '/account'));

  if (!isCustomerAccountsConfigured()) {
    redirect(`/account/login?error=config&next=${encodeURIComponent(returnTo)}`);
  }

  const request = requestFromHeaders();
  const origin = getRequestOrigin(request);
  const redirectUri = getAccountCallbackUrl(request);
  const secure = isSecureOrigin(origin);

  const email = String(formData.get('email') || '')
    .trim()
    .toLowerCase();

  let authorize: Awaited<ReturnType<typeof buildAuthorizeUrl>>;

  try {
    authorize = await buildAuthorizeUrl({
      redirectUri,
      loginHint: email || undefined
    });
  } catch (error) {
    console.error('Could not start customer sign-in', error);
    redirect(`/account/login?error=sign-in-failed&next=${encodeURIComponent(returnTo)}`);
  }

  const cookieStore = cookies();
  const cookieOpts = oauthCookieOptions(secure);
  cookieStore.set(OAUTH_STATE_COOKIE, authorize.state, cookieOpts);
  cookieStore.set(OAUTH_VERIFIER_COOKIE, authorize.verifier, cookieOpts);
  cookieStore.set(OAUTH_RETURN_COOKIE, returnTo, cookieOpts);

  redirect(authorize.url);
}

export async function logoutAction(): Promise<void> {
  const cookieStore = cookies();
  const session = getCustomerAccountSession();
  const cartId = cookieStore.get('cartId')?.value;

  if (cartId) {
    try {
      await clearCartBuyerIdentity(cartId);
    } catch {
      // Not critical.
    }
  }

  let logoutUrl: string | undefined;

  if (session?.idToken) {
    try {
      const origin = getRequestOrigin(requestFromHeaders());
      logoutUrl = await buildLogoutUrl({ idToken: session.idToken, origin });
    } catch {
      // Fall back to clearing the local session only.
    }
  }

  if (session?.refreshToken) {
    try {
      await revokeCustomerAccountToken(session.refreshToken);
    } catch {
      // Even if Shopify cannot revoke it, clear the local session.
    }
  }

  clearCustomerAccountSession();

  if (logoutUrl) {
    redirect(logoutUrl);
  }

  redirect('/');
}