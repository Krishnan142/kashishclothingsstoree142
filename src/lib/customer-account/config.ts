import { isDemoMode } from '@/lib/utils';
import { headers } from 'next/headers';

export const CUSTOMER_ACCOUNT_SCOPE = 'openid email customer-account-api:full';
export const CUSTOMER_ACCOUNT_USER_AGENT = 'clothing-store/1.0 (+headless-storefront)';

type OpenIdConfiguration = {
  authorization_endpoint: string;
  token_endpoint: string;
  end_session_endpoint?: string;
  revocation_endpoint?: string;
};

type CustomerApiConfiguration = {
  graphql_api: string;
};

export type CustomerAccountEndpoints = {
  authorizationEndpoint: string;
  tokenEndpoint: string;
  endSessionEndpoint?: string;
  revocationEndpoint?: string;
  graphqlEndpoint: string;
};

const DISCOVERY_TTL = 60 * 60 * 1000;

let cachedEndpoints: { value: CustomerAccountEndpoints; expiresAt: number } | undefined;

const stripProtocol = (value: string) => value.replace(/^https?:\/\//i, '').replace(/\/+$/, '');

export function getStoreDomain(): string {
  return stripProtocol(process.env.SHOPIFY_STORE_DOMAIN || '');
}

export function getCustomerAccountClientId(): string {
  return process.env.SHOPIFY_CUSTOMER_ACCOUNT_CLIENT_ID?.trim() || '';
}

/**
 * Customer accounts are available as soon as a Headless (or Hydrogen) channel
 * has issued a Customer Account API client ID. Without it we show setup help
 * instead of sending customers to a broken Shopify page.
 */
export function isCustomerAccountsConfigured(): boolean {
  return !isDemoMode() && Boolean(getStoreDomain()) && Boolean(getCustomerAccountClientId());
}

/**
 * Public base URL of the current request. Used to build the OAuth callback so
 * the app works on Vercel previews and custom domains without extra config.
 *
 * Localhost tunnels (cloudflared, ngrok, …) forward to the app with
 * `Host: localhost:3000` and `X-Forwarded-Proto: https`. Trusting that pair
 * would produce `https://localhost:3000` links, which browsers reject with
 * `ERR_SSL_PROTOCOL_ERROR` because the dev server only speaks HTTP. In that
 * case fall back to the registered callback URL, which is the real public
 * origin.
 */
export function getRequestOrigin(): string {
  const headerStore = headers();
  const host = headerStore.get('x-forwarded-host') || headerStore.get('host');

  if (!host) {
    return '';
  }

  const forwardedProto = headerStore.get('x-forwarded-proto');
  const isLocal = /^(localhost|127\.0\.0\.1)(:|$)/i.test(host);

  if (isLocal && forwardedProto === 'https') {
    const configured = process.env.SHOPIFY_CUSTOMER_ACCOUNT_REDIRECT_URI?.trim();

    if (configured) {
      try {
        return new URL(configured).origin;
      } catch {
        // Invalid config; fall through to the request host.
      }
    }
  }

  const proto = forwardedProto || (isLocal ? 'http' : 'https');

  return `${proto}://${host}`;
}

export function getRedirectUri(origin: string): string {
  const configured = process.env.SHOPIFY_CUSTOMER_ACCOUNT_REDIRECT_URI?.trim();

  if (configured) {
    return configured;
  }

  return `${origin.replace(/\/+$/, '')}/account/callback`;
}

/**
 * The one origin sign-in is allowed to happen on.
 *
 * Shopify always sends the customer back to the registered callback URL, so the
 * `state`/PKCE cookies must be written on that same host. If someone starts the
 * flow on a different host — most commonly `http://localhost:3000` while a
 * tunnel callback is registered — the cookies land on the wrong host and the
 * callback fails its state check. Returning the callback origin here lets the
 * login flow move to the canonical host before any OAuth cookies are written.
 */
export function getCanonicalOrigin(origin?: string): string {
  const configured = process.env.SHOPIFY_CUSTOMER_ACCOUNT_REDIRECT_URI?.trim();

  if (configured) {
    try {
      return new URL(configured).origin;
    } catch {
      // Invalid config; fall through to the request origin.
    }
  }

  return origin || getRequestOrigin();
}

export function getPostLogoutRedirectUri(origin: string): string {
  const configured = process.env.SHOPIFY_CUSTOMER_ACCOUNT_POST_LOGOUT_REDIRECT_URI?.trim();

  if (configured) {
    return configured;
  }

  return `${origin.replace(/\/+$/, '')}/`;
}

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    headers: {
      Accept: 'application/json',
      'User-Agent': CUSTOMER_ACCOUNT_USER_AGENT
    },
    cache: 'no-store'
  });

  if (!response.ok) {
    throw new Error(`Customer account discovery failed (${response.status}) for ${url}`);
  }

  return (await response.json()) as T;
}

/**
 * Resolve Shopify's authentication and GraphQL endpoints from the store's
 * discovery documents, as recommended by Shopify. This keeps the app working if
 * Shopify moves the endpoints or the store gets a custom customer-account domain.
 */
export async function getCustomerAccountEndpoints(): Promise<CustomerAccountEndpoints> {
  const now = Date.now();

  if (cachedEndpoints && cachedEndpoints.expiresAt > now) {
    return cachedEndpoints.value;
  }

  const domain = getStoreDomain();

  if (!domain) {
    throw new Error('SHOPIFY_STORE_DOMAIN is not configured.');
  }

  const [openId, customerApi] = await Promise.all([
    fetchJson<OpenIdConfiguration>(`https://${domain}/.well-known/openid-configuration`),
    fetchJson<CustomerApiConfiguration>(`https://${domain}/.well-known/customer-account-api`)
  ]);

  if (!openId.authorization_endpoint || !openId.token_endpoint || !customerApi.graphql_api) {
    throw new Error('Shopify returned an incomplete customer account configuration.');
  }

  const value: CustomerAccountEndpoints = {
    authorizationEndpoint: openId.authorization_endpoint,
    tokenEndpoint: openId.token_endpoint,
    endSessionEndpoint: openId.end_session_endpoint,
    revocationEndpoint: openId.revocation_endpoint,
    graphqlEndpoint: customerApi.graphql_api
  };

  cachedEndpoints = { value, expiresAt: now + DISCOVERY_TTL };

  return value;
}
