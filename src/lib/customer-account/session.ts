import 'server-only';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import { refreshCustomerAccountToken, type CustomerAccountTokenResponse } from './oauth';

export const CUSTOMER_ACCOUNT_ACCESS_COOKIE = 'ca_access_token';
export const CUSTOMER_ACCOUNT_REFRESH_COOKIE = 'ca_refresh_token';
export const CUSTOMER_ACCOUNT_EXPIRES_COOKIE = 'ca_expires_at';
export const CUSTOMER_ACCOUNT_ID_TOKEN_COOKIE = 'ca_id_token';

export const OAUTH_STATE_COOKIE = 'ca_oauth_state';
export const OAUTH_VERIFIER_COOKIE = 'ca_oauth_verifier';
export const OAUTH_REDIRECT_COOKIE = 'ca_oauth_redirect';
export const OAUTH_RETURN_COOKIE = 'ca_oauth_return';

const SESSION_MAX_AGE = 60 * 60 * 24 * 30;

export function isSecureOrigin(origin: string): boolean {
  return origin.startsWith('https://');
}

function baseCookieOptions(secure: boolean) {
  return {
    httpOnly: true,
    secure,
    sameSite: 'lax' as const,
    path: '/'
  };
}

export function oauthCookieOptions(secure: boolean) {
  return {
    ...baseCookieOptions(secure),
    // Allow time to receive and enter the emailed one-time code.
    maxAge: 60 * 60
  };
}

export type CustomerAccountSession = {
  accessToken: string;
  refreshToken?: string;
  expiresAt: number;
  idToken?: string;
};

export function getCustomerAccountSession(): CustomerAccountSession | undefined {
  const cookieStore = cookies();
  const accessToken = cookieStore.get(CUSTOMER_ACCOUNT_ACCESS_COOKIE)?.value;

  if (!accessToken) {
    return undefined;
  }

  return {
    accessToken,
    refreshToken: cookieStore.get(CUSTOMER_ACCOUNT_REFRESH_COOKIE)?.value,
    expiresAt: Number(cookieStore.get(CUSTOMER_ACCOUNT_EXPIRES_COOKIE)?.value || 0),
    idToken: cookieStore.get(CUSTOMER_ACCOUNT_ID_TOKEN_COOKIE)?.value
  };
}

type CookieOptions = {
  httpOnly?: boolean;
  secure?: boolean;
  sameSite?: 'lax' | 'strict' | 'none';
  path?: string;
  maxAge?: number;
};

type CookieSetter = {
  /* eslint-disable no-unused-vars */
  set: (name: string, value: string, options?: CookieOptions) => void;
  delete: (name: string) => void;
  /* eslint-enable no-unused-vars */
};

export function applyCustomerAccountSession(
  cookieStore: CookieSetter,
  tokens: CustomerAccountTokenResponse,
  options: { secure: boolean }
): void {
  const cookieBase = baseCookieOptions(options.secure);

  cookieStore.set(CUSTOMER_ACCOUNT_ACCESS_COOKIE, tokens.access_token, {
    ...cookieBase,
    maxAge: SESSION_MAX_AGE
  });
  cookieStore.set(
    CUSTOMER_ACCOUNT_EXPIRES_COOKIE,
    String(Date.now() + tokens.expires_in * 1000),
    {
      ...cookieBase,
      maxAge: SESSION_MAX_AGE
    }
  );

  if (tokens.refresh_token) {
    cookieStore.set(CUSTOMER_ACCOUNT_REFRESH_COOKIE, tokens.refresh_token, {
      ...cookieBase,
      maxAge: SESSION_MAX_AGE
    });
  }

  if (tokens.id_token) {
    cookieStore.set(CUSTOMER_ACCOUNT_ID_TOKEN_COOKIE, tokens.id_token, {
      ...cookieBase,
      maxAge: SESSION_MAX_AGE
    });
  }
}

export function setCustomerAccountSession(
  tokens: CustomerAccountTokenResponse,
  options: { secure: boolean }
): void {
  applyCustomerAccountSession(cookies(), tokens, options);
}

export function clearCustomerAccountSessionCookies(cookieStore: CookieSetter): void {
  [
    CUSTOMER_ACCOUNT_ACCESS_COOKIE,
    CUSTOMER_ACCOUNT_REFRESH_COOKIE,
    CUSTOMER_ACCOUNT_EXPIRES_COOKIE,
    CUSTOMER_ACCOUNT_ID_TOKEN_COOKIE
  ].forEach((name) => cookieStore.delete(name));
}

export function clearOAuthSessionCookies(cookieStore: CookieSetter): void {
  [OAUTH_STATE_COOKIE, OAUTH_VERIFIER_COOKIE, OAUTH_REDIRECT_COOKIE, OAUTH_RETURN_COOKIE].forEach(
    (name) => cookieStore.delete(name)
  );
}

export function clearCustomerAccountSession(): void {
  clearCustomerAccountSessionCookies(cookies());
}

export function clearOAuthCookies(): void {
  clearOAuthSessionCookies(cookies());
}

export function isCustomerAccountSessionExpired(session: CustomerAccountSession): boolean {
  // Refresh a little early so a token never expires between the check and the
  // GraphQL request.
  return !session.expiresAt || session.expiresAt <= Date.now() + 30_000;
}

/**
 * Return the access token for server components, sending the customer through
 * the refresh route when the short-lived token has expired.
 */
export function requireCustomerAccountAccessToken(nextPath: string): string {
  const session = getCustomerAccountSession();

  if (!session) {
    redirect(`/account/login?next=${encodeURIComponent(nextPath)}`);
  }

  if (isCustomerAccountSessionExpired(session)) {
    redirect(`/account/refresh?next=${encodeURIComponent(nextPath)}`);
  }

  return session.accessToken;
}

/**
 * Cart actions may run long after the last account page load. Refresh lazily
 * when possible so the checkout is still attached to the customer.
 */
export async function getFreshCustomerAccountAccessToken(options?: {
  secure?: boolean;
}): Promise<string | undefined> {
  const session = getCustomerAccountSession();

  if (!session) {
    return undefined;
  }

  if (!isCustomerAccountSessionExpired(session)) {
    return session.accessToken;
  }

  if (!session.refreshToken) {
    return undefined;
  }

  try {
    const tokens = await refreshCustomerAccountToken(session.refreshToken);
    // When refreshing from a server action/component we may not know origin;
    // default to secure in production-like HTTPS contexts is handled by caller.
    // If unknown, prefer secure=true to avoid leaking tokens over http in prod.
    const secure = options?.secure ?? process.env.NODE_ENV === 'production';
    setCustomerAccountSession(tokens, { secure });
    return tokens.access_token;
  } catch {
    return undefined;
  }
}

/**
 * Only allow redirects back into the account area. This prevents the OAuth
 * `next` parameter from being used as an open redirect.
 */
export function safeReturnPath(value: string | null | undefined): string {
  if (!value || !value.startsWith('/') || value.startsWith('//')) {
    return '/account';
  }

  if (
    value.startsWith('/account/login') ||
    value.startsWith('/account/callback') ||
    value.startsWith('/account/refresh') ||
    value.startsWith('/account/forgot-password') ||
    value.startsWith('/account/reset')
  ) {
    return '/account';
  }

  if (value === '/account' || value.startsWith('/account/') || value.startsWith('/account?')) {
    return value;
  }

  return '/account';
}