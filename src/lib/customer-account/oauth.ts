import {
  CUSTOMER_ACCOUNT_SCOPE,
  CUSTOMER_ACCOUNT_USER_AGENT,
  getCustomerAccountClientId,
  getCustomerAccountEndpoints,
  getPostLogoutRedirectUri,
  getRedirectUri
} from './config';
import { createCodeChallenge, createCodeVerifier, createOAuthState } from './pkce';

export type CustomerAccountTokenResponse = {
  access_token: string;
  expires_in: number;
  refresh_token?: string;
  id_token?: string;
  token_type?: string;
  scope?: string;
};

type TokenErrorPayload = {
  error?: string;
  error_description?: string;
};

async function requestToken(body: URLSearchParams): Promise<CustomerAccountTokenResponse> {
  const { tokenEndpoint } = await getCustomerAccountEndpoints();

  const response = await fetch(tokenEndpoint, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/x-www-form-urlencoded',
      'User-Agent': CUSTOMER_ACCOUNT_USER_AGENT
    },
    body,
    cache: 'no-store'
  });

  const text = await response.text();
  let payload: (CustomerAccountTokenResponse & TokenErrorPayload) | undefined;

  try {
    payload = JSON.parse(text) as CustomerAccountTokenResponse & TokenErrorPayload;
  } catch {
    payload = undefined;
  }

  if (!response.ok || !payload?.access_token) {
    const reason =
      payload?.error_description ||
      payload?.error ||
      (text ? text.slice(0, 200) : `HTTP ${response.status}`);

    throw new Error(`Shopify sign-in failed: ${reason}`);
  }

  return {
    ...payload,
    expires_in: Number(payload.expires_in) || 3600
  };
}

export type AuthorizeRequest = {
  url: string;
  state: string;
  verifier: string;
  redirectUri: string;
};

export async function buildAuthorizeUrl({
  origin,
  loginHint
}: {
  origin: string;
  loginHint?: string;
}): Promise<AuthorizeRequest> {
  const clientId = getCustomerAccountClientId();

  if (!clientId) {
    throw new Error('SHOPIFY_CUSTOMER_ACCOUNT_CLIENT_ID is not configured.');
  }

  const { authorizationEndpoint } = await getCustomerAccountEndpoints();
  const redirectUri = getRedirectUri(origin);
  const verifier = createCodeVerifier();
  const state = createOAuthState();

  const url = new URL(authorizationEndpoint);
  url.searchParams.set('scope', CUSTOMER_ACCOUNT_SCOPE);
  url.searchParams.set('client_id', clientId);
  url.searchParams.set('response_type', 'code');
  url.searchParams.set('redirect_uri', redirectUri);
  url.searchParams.set('state', state);
  url.searchParams.set('code_challenge', await createCodeChallenge(verifier));
  url.searchParams.set('code_challenge_method', 'S256');

  if (loginHint) {
    url.searchParams.set('login_hint', loginHint);
  }

  return { url: url.toString(), state, verifier, redirectUri };
}

export async function exchangeAuthorizationCode({
  code,
  verifier,
  redirectUri
}: {
  code: string;
  verifier: string;
  redirectUri: string;
}): Promise<CustomerAccountTokenResponse> {
  const body = new URLSearchParams({
    grant_type: 'authorization_code',
    client_id: getCustomerAccountClientId(),
    redirect_uri: redirectUri,
    code,
    code_verifier: verifier
  });

  return requestToken(body);
}

export async function refreshCustomerAccountToken(
  refreshToken: string
): Promise<CustomerAccountTokenResponse> {
  const body = new URLSearchParams({
    grant_type: 'refresh_token',
    client_id: getCustomerAccountClientId(),
    refresh_token: refreshToken
  });

  return requestToken(body);
}

export async function revokeCustomerAccountToken(token: string): Promise<void> {
  const { revocationEndpoint } = await getCustomerAccountEndpoints();

  if (!revocationEndpoint) {
    return;
  }

  const body = new URLSearchParams({
    token,
    client_id: getCustomerAccountClientId()
  });

  await fetch(revocationEndpoint, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/x-www-form-urlencoded',
      'User-Agent': CUSTOMER_ACCOUNT_USER_AGENT
    },
    body,
    cache: 'no-store'
  });
}

/**
 * Shopify's logout endpoint ends the customer's Shopify session too. It only
 * redirects back to a URL registered as the client's Logout URL, so the app
 * opts in once the merchant has configured one.
 */
export async function buildLogoutUrl({
  idToken,
  origin
}: {
  idToken: string;
  origin: string;
}): Promise<string> {
  const { endSessionEndpoint } = await getCustomerAccountEndpoints();

  if (!endSessionEndpoint) {
    throw new Error('Shopify did not provide a logout endpoint.');
  }

  const url = new URL(endSessionEndpoint);
  url.searchParams.set('id_token_hint', idToken);
  url.searchParams.set('post_logout_redirect_uri', getPostLogoutRedirectUri(origin));

  return url.toString();
}
