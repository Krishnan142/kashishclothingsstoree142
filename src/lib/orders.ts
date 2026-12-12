import type { CustomerAccountOrder } from './customer-account/types';

export type OrderStatusTone = 'success' | 'pending' | 'neutral' | 'danger';

const humanize = (value: string) =>
  value
    .toLowerCase()
    .split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

export const formatOrderDate = (value: string) =>
  new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short'
  }).format(new Date(value));

type Status = {
  label: string;
  tone: OrderStatusTone;
};

export function getPaymentStatus(
  order: Pick<CustomerAccountOrder, 'financialStatus'>
): Status {
  switch (order.financialStatus) {
    case 'PAID':
      return { label: 'Paid', tone: 'success' };
    case 'PENDING':
    case 'AUTHORIZED':
    case 'PARTIALLY_PAID':
      return { label: humanize(order.financialStatus), tone: 'pending' };
    case 'REFUNDED':
    case 'PARTIALLY_REFUNDED':
      return { label: humanize(order.financialStatus), tone: 'neutral' };
    case 'VOIDED':
    case 'EXPIRED':
      return { label: humanize(order.financialStatus), tone: 'danger' };
    default:
      return {
        label: order.financialStatus ? humanize(order.financialStatus) : 'Pending',
        tone: 'pending'
      };
  }
}

export function getFulfillmentStatus(
  order: Pick<CustomerAccountOrder, 'cancelledAt' | 'fulfillmentStatus'>
): Status {
  if (order.cancelledAt) {
    return { label: 'Canceled', tone: 'danger' };
  }

  switch (order.fulfillmentStatus) {
    case 'FULFILLED':
      return { label: 'Fulfilled', tone: 'success' };
    case 'PARTIALLY_FULFILLED':
      return { label: 'Partially fulfilled', tone: 'pending' };
    case 'RESTOCKED':
      return { label: 'Restocked', tone: 'danger' };
    case 'PENDING_FULFILLMENT':
    case 'OPEN':
    case 'IN_PROGRESS':
      return { label: humanize(order.fulfillmentStatus), tone: 'pending' };
    case 'ON_HOLD':
    case 'SCHEDULED':
      return { label: humanize(order.fulfillmentStatus), tone: 'neutral' };
    default:
      return {
        label: order.fulfillmentStatus ? humanize(order.fulfillmentStatus) : 'Processing',
        tone: 'pending'
      };
  }
}

export const getOrderItemCount = (order: CustomerAccountOrder) =>
  order.lineItems.edges.reduce((total, { node }) => total + (node.quantity || 0), 0);

// Customer Account API order IDs look like `gid://shopify/Order/1234567890`.
// Use only the numeric ID in the URL.
export const getOrderPathId = (order: Pick<CustomerAccountOrder, 'id'>) =>
  (order.id.split('?')[0] ?? order.id).split('/').pop() as string;

export const orderMatchesPathId = (
  order: Pick<CustomerAccountOrder, 'id'>,
  pathId: string
) => getOrderPathId(order) === (pathId.split('?')[0] ?? pathId);
