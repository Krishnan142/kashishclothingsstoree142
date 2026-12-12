'use server';

import {
  getCanonicalOrigin,
  getRequestOrigin,
  isCustomerAccountsConfigured
} from '@/lib/customer-account/config';
import {
  buildAuthorizeUrl,
  buildLogoutUrl,
  revokeCustomerAccountToken
} from '@/lib/customer-account/oauth';
import {
  OAUTH_REDIRECT_COOKIE,
  OAUTH_RETURN_COOKIE,
  OAUTH_STATE_COOKIE,
  OAUTH_VERIFIER_COOKIE,
  clearCustomerAccountSession,
  getCustomerAccountSession,
  oauthCookieOptions,
  safeReturnPath
} from '@/lib/customer-account/session';
import { clearCartBuyerIdentity } from '@/lib/shopify';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

/**
 * Send the customer to Shopify's hosted, passwordless sign-in. Shopify emails a
 * one-time code and redirects back to /account/callback with an auth code.
 *
 * Errors redirect back to the login page instead of being returned as form
 * state, which keeps this usable as a plain (no-JavaScript) form action.
 */
export async function startLoginAction(formData: FormData): Promise<void> {
  const returnTo = safeReturnPath(String(formData.get('next') || '/account'));

  if (!isCustomerAccountsConfigured()) {
    redirect(`/account/login?error=config&next=${encodeURIComponent(returnTo)}`);
  }

  // Shopify returns to the registered callback host, so the OAuth cookies must
  // be written there. If the form was submitted from another host (typically
  // localhost while a tunnel callback is registered), restart the flow on the
  // canonical host so the state cookie and the callback share an origin.
  const origin = getRequestOrigin();
  const canonicalOrigin = getCanonicalOrigin(origin);

  if (origin && canonicalOrigin && canonicalOrigin !== origin) {
    const loginUrl = new URL('/account/login', canonicalOrigin);
    loginUrl.searchParams.set('next', returnTo);
    redirect(loginUrl.toString());
  }

  const email = String(formData.get('email') || '')
    .trim()
    .toLowerCase();

  let authorize: Awaited<ReturnType<typeof buildAuthorizeUrl>>;

  try {
    authorize = await buildAuthorizeUrl({
      origin: canonicalOrigin,
      loginHint: email || undefined
    });
  } catch (error) {
    console.error('Could not start customer sign-in', error);
    redirect(`/account/login?error=sign-in-failed&next=${encodeURIComponent(returnTo)}`);
  }

  const cookieStore = cookies();
  cookieStore.set(OAUTH_STATE_COOKIE, authorize.state, oauthCookieOptions);
  cookieStore.set(OAUTH_VERIFIER_COOKIE, authorize.verifier, oauthCookieOptions);
  cookieStore.set(OAUTH_REDIRECT_COOKIE, authorize.redirectUri, oauthCookieOptions);
  cookieStore.set(OAUTH_RETURN_COOKIE, returnTo, oauthCookieOptions);

  redirect(authorize.url);
}

export async function logoutAction(): Promise<void> {
  const cookieStore = cookies();
  const session = getCustomerAccountSession();
  const cartId = cookieStore.get('cartId')?.value;

  if (cartId) {
    try {
      // Don't leave the cart linked to this customer after they sign out.
      await clearCartBuyerIdentity(cartId);
    } catch {
      // Not critical.
    }
  }

  // Only call Shopify's logout endpoint when a Logout URL is registered for
  // this client. Otherwise Shopify would reject the redirect.
  let logoutUrl: string | undefined;
  const endShopifySession = Boolean(
    process.env.SHOPIFY_CUSTOMER_ACCOUNT_POST_LOGOUT_REDIRECT_URI?.trim()
  );

  if (endShopifySession && session?.idToken) {
    try {
      logoutUrl = await buildLogoutUrl({ idToken: session.idToken, origin: getRequestOrigin() });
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
