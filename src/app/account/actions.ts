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
  requireCustomerAccountAccessToken,
  safeReturnPath
} from '@/lib/customer-account/session';
import { CustomerAccountAuthError, updateCustomerAccount } from '@/lib/customer-account/graphql';
import { clearCartBuyerIdentity } from '@/lib/shopify';
import { revalidatePath } from 'next/cache';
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

export type ProfileActionState = { ok: boolean; message: string } | null;

export async function updateProfileAction(
  _prevState: ProfileActionState,
  formData: FormData
): Promise<ProfileActionState> {
  const accessToken = requireCustomerAccountAccessToken('/account');

  const firstName = String(formData.get('firstName') || '').trim();
  const lastName = String(formData.get('lastName') || '').trim();

  try {
    const result = await updateCustomerAccount(accessToken, { firstName, lastName });

    if (result.userErrors?.length) {
      return {
        ok: false,
        message: result.userErrors[0]?.message || 'Could not update your profile.'
      };
    }

    revalidatePath('/account');
    return { ok: true, message: 'Profile updated.' };
  } catch (error) {
    if (error instanceof CustomerAccountAuthError) {
      redirect('/account/login?error=session-expired');
    }

    const digest = (error as { digest?: string })?.digest;
    if (typeof digest === 'string' && digest.startsWith('NEXT_REDIRECT')) {
      throw error;
    }

    console.error('Could not update customer profile', error);
    return { ok: false, message: 'Could not update your profile. Please try again.' };
  }
}