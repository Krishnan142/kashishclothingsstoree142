import { isDemoMode } from '@/lib/utils';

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

export function getShopId(): string {
  const explicit = process.env.SHOPIFY_SHOP_ID?.trim();
  if (explicit) return stripProtocol(explicit);

  const domain = process.env.SHOPIFY_STORE_DOMAIN?.trim();
  if (!domain) return '';

  const normalized = stripProtocol(domain);
  return normalized.replace(/\.myshopify\.com$/i, '');
}

export function getStoreDomain(): string {
  const explicitDomain = process.env.SHOPIFY_STORE_DOMAIN?.trim();
  if (explicitDomain) return stripProtocol(explicitDomain);

  const shopId = getShopId();
  return shopId ? `${shopId}.myshopify.com` : '';
}

export function getCustomerAccountClientId(): string {
  return process.env.SHOPIFY_CUSTOMER_ACCOUNT_CLIENT_ID?.trim() || '';
}

export function isCustomerAccountsConfigured(): boolean {
  return !isDemoMode() && Boolean(getStoreDomain()) && Boolean(getCustomerAccountClientId());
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
 * discovery documents, as recommended by Shopify.
 */
export async function getCustomerAccountEndpoints(): Promise<CustomerAccountEndpoints> {
  const now = Date.now();

  if (cachedEndpoints && cachedEndpoints.expiresAt > now) {
    return cachedEndpoints.value;
  }

  const domain = getStoreDomain();

  if (!domain) {
    throw new Error('SHOPIFY_STORE_DOMAIN (or SHOPIFY_SHOP_ID) is not configured.');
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