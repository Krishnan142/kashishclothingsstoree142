import { CUSTOMER_ACCOUNT_USER_AGENT, getCustomerAccountEndpoints } from './config';
import type { CustomerAccountCustomer, CustomerAccountOrder } from './types';

export class CustomerAccountAuthError extends Error {
  constructor(message = 'The customer session is no longer valid.') {
    super(message);
    this.name = 'CustomerAccountAuthError';
  }
}

export class CustomerAccountApiError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'CustomerAccountApiError';
  }
}

const imageFragment = /* GraphQL */ `
  fragment image on Image {
    url
    altText
    width
    height
  }
`;

const moneyFragment = /* GraphQL */ `
  fragment money on MoneyV2 {
    amount
    currencyCode
  }
`;

const addressFragment = /* GraphQL */ `
  fragment address on CustomerAddress {
    formatted
    name
    phoneNumber
    address1
    address2
    city
    province
    country
    zip
  }
`;

const lineItemFragment = /* GraphQL */ `
  fragment lineItem on LineItem {
    id
    name
    title
    variantTitle
    quantity
    image {
      ...image
    }
    price {
      ...money
    }
    totalPrice {
      ...money
    }
  }
`;

const orderFragment = /* GraphQL */ `
  fragment order on Order {
    id
    name
    number
    processedAt
    financialStatus
    fulfillmentStatus
    statusPageUrl
    currencyCode
    cancelledAt
    cancelReason
    email
    totalPrice {
      ...money
    }
    subtotal {
      ...money
    }
    totalShipping {
      ...money
    }
    totalTax {
      ...money
    }
    shippingAddress {
      ...address
    }
    lineItems(first: 100) {
      edges {
        node {
          ...lineItem
        }
      }
    }
  }
  ${moneyFragment}
  ${addressFragment}
  ${imageFragment}
  ${lineItemFragment}
`;

const customerQuery = /* GraphQL */ `
  query CustomerAccountCustomer($ordersFirst: Int!) {
    customer {
      id
      displayName
      firstName
      lastName
      emailAddress {
        emailAddress
      }
      orders(first: $ordersFirst, reverse: true, sortKey: PROCESSED_AT) {
        edges {
          node {
            ...order
          }
        }
      }
    }
  }
  ${orderFragment}
`;

const orderQuery = /* GraphQL */ `
  query CustomerAccountOrder($id: ID!) {
    order(id: $id) {
      ...order
    }
  }
  ${orderFragment}
`;

const customerUpdateMutation = /* GraphQL */ `
  mutation CustomerUpdate($input: CustomerUpdateInput!) {
    customerUpdate(input: $input) {
      customer {
        id
        displayName
        firstName
        lastName
        emailAddress {
          emailAddress
        }
      }
      userErrors {
        field
        message
      }
    }
  }
`;

type GraphQLError = {
  message: string;
  extensions?: { code?: string };
};

type GraphQLResponse<T> = {
  data?: T;
  errors?: GraphQLError[];
};

async function customerAccountFetch<T>(
  accessToken: string,
  query: string,
  variables: Record<string, unknown>
): Promise<T> {
  const { graphqlEndpoint } = await getCustomerAccountEndpoints();

  const response = await fetch(graphqlEndpoint, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      Authorization: accessToken,
      'User-Agent': CUSTOMER_ACCOUNT_USER_AGENT
    },
    body: JSON.stringify({ query, variables }),
    cache: 'no-store'
  });

  if (response.status === 401 || response.status === 403) {
    throw new CustomerAccountAuthError();
  }

  const text = await response.text();
  let payload: GraphQLResponse<T>;

  try {
    payload = JSON.parse(text) as GraphQLResponse<T>;
  } catch {
    throw new CustomerAccountApiError(`Shopify returned an unreadable response (${response.status}).`);
  }

  if (!response.ok) {
    throw new CustomerAccountApiError(
      payload.errors?.[0]?.message || `Shopify request failed (${response.status}).`
    );
  }

  if (payload.errors?.length) {
    const firstError = payload.errors[0];
    const code = firstError?.extensions?.code;

    // Shopify can return HTTP 200 with a GraphQL auth error when the access
    // token has expired, so treat those the same as a 401/403.
    if (code === 'UNAUTHENTICATED' || code === 'UNAUTHORIZED' || code === 'ACCESS_DENIED') {
      throw new CustomerAccountAuthError();
    }

    throw new CustomerAccountApiError(firstError?.message || 'Shopify request failed.');
  }

  if (!payload.data) {
    throw new CustomerAccountApiError('Shopify returned no data.');
  }

  return payload.data;
}

export async function getCustomerAccount(
  accessToken: string
): Promise<CustomerAccountCustomer | null> {
  const data = await customerAccountFetch<{ customer: CustomerAccountCustomer | null }>(
    accessToken,
    customerQuery,
    { ordersFirst: 50 }
  );

  return data.customer;
}

export async function getCustomerAccountOrder(
  accessToken: string,
  orderId: string
): Promise<CustomerAccountOrder | null> {
  const data = await customerAccountFetch<{ order: CustomerAccountOrder | null }>(
    accessToken,
    orderQuery,
    { id: orderId }
  );

  return data.order;
}

export type CustomerUpdateResult = {
  customer: {
    id: string;
    displayName: string;
    firstName: string | null;
    lastName: string | null;
    emailAddress: { emailAddress: string | null } | null;
  } | null;
  userErrors: { field?: string[] | null; message: string }[];
};

export async function updateCustomerAccount(
  accessToken: string,
  input: { firstName?: string; lastName?: string }
): Promise<CustomerUpdateResult> {
  const data = await customerAccountFetch<{ customerUpdate: CustomerUpdateResult }>(
    accessToken,
    customerUpdateMutation,
    { input }
  );

  return data.customerUpdate;
}
