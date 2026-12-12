import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';

import StatusBadge from '@/components/account/status-badge';
import Price from '@/components/common/price';
import {
  CustomerAccountAuthError,
  getCustomerAccountOrder
} from '@/lib/customer-account/graphql';
import { requireCustomerAccountAccessToken } from '@/lib/customer-account/session';
import type { CustomerAccountOrder } from '@/lib/customer-account/types';
import { formatOrderDate, getFulfillmentStatus, getPaymentStatus } from '@/lib/orders';

export const metadata: Metadata = {
  title: 'Order Details'
};

export const dynamic = 'force-dynamic';

export default async function OrderDetailsPage({ params }: { params: { id: string } }) {
  const nextPath = `/account/orders/${params.id}`;
  const accessToken = requireCustomerAccountAccessToken(nextPath);

  if (!/^\d+$/.test(params.id)) {
    notFound();
  }

  let order: CustomerAccountOrder | null;

  try {
    order = await getCustomerAccountOrder(accessToken, `gid://shopify/Order/${params.id}`);
  } catch (error) {
    if (error instanceof CustomerAccountAuthError) {
      redirect('/account/login?error=session-expired');
    }

    throw error;
  }

  if (!order) {
    notFound();
  }

  const payment = getPaymentStatus(order);
  const fulfillment = getFulfillmentStatus(order);
  const items = order.lineItems.edges.map(({ node }) => node);
  const currencyCode = order.currencyCode;

  return (
    <div>
      <Link
        href="/account"
        className="text-sm font-semibold text-darkPurple transition-colors hover:text-purple"
      >
        ← Back to my account
      </Link>

      <div className="mt-6 flex flex-col gap-5 border-b border-purple pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple">Order</p>
          <h1 className="mt-2 font-lora text-[clamp(32px,24px_+_2vw,44px)] font-bold text-darkPurple">
            {order.name}
          </h1>
          <p className="mt-1 text-darkPurple">Placed {formatOrderDate(order.processedAt)}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge {...payment} />
          <StatusBadge {...fulfillment} />
        </div>
      </div>

      <ul className="mt-8 divide-y divide-purple/50 overflow-hidden rounded-[12px] border border-purple/60 bg-white">
        {items.map((item, index) => {
          const image = item.image;
          const quantity = item.quantity;
          const amount = item.totalPrice?.amount ?? item.price?.amount ?? '0';
          const variant = item.variantTitle;

          return (
            <li key={`${item.id}-${index}`}>
              <div className="flex gap-4 p-4">
                <div className="relative h-24 w-20 flex-none overflow-hidden rounded-md bg-neutral-100">
                  {image ? (
                    <Image
                      src={image.url}
                      alt={image.altText || item.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col justify-between gap-3">
                  <div>
                    <p className="font-lora text-lg font-bold text-darkPurple">{item.name}</p>
                    {variant && variant !== 'Default Title' ? (
                      <p className="text-sm text-darkPurple">{variant}</p>
                    ) : null}
                    <p className="mt-1 text-sm text-darkPurple">Quantity: {quantity}</p>
                  </div>
                  <Price
                    amount={amount}
                    currencyCode={currencyCode}
                    className="text-base font-bold text-darkPurple"
                  />
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-[12px] border border-purple/60 bg-white p-5">
          <h2 className="font-lora text-xl font-bold text-darkPurple">Shipping address</h2>
          {order.shippingAddress ? (
            <address className="mt-3 text-sm not-italic leading-relaxed text-darkPurple">
              {order.shippingAddress.formatted.map((line, index) => (
                <span key={`${line}-${index}`} className="block">
                  {line}
                </span>
              ))}
              {order.shippingAddress.phoneNumber ? (
                <span className="mt-2 block">{order.shippingAddress.phoneNumber}</span>
              ) : null}
            </address>
          ) : (
            <p className="mt-3 text-sm text-darkPurple">No shipping address on this order.</p>
          )}
        </div>

        <div className="rounded-[12px] border border-purple/60 bg-white p-5 text-sm text-darkPurple">
          <h2 className="font-lora text-xl font-bold text-darkPurple">Order summary</h2>
          <dl className="mt-3 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-4">
              <dt>Subtotal</dt>
              <dd>
                <Price
                  amount={order.subtotal?.amount ?? order.totalPrice.amount}
                  currencyCode={order.currencyCode}
                  className="text-sm font-semibold text-darkPurple"
                />
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt>Shipping</dt>
              <dd>
                <Price
                  amount={order.totalShipping.amount}
                  currencyCode={order.currencyCode}
                  className="text-sm font-semibold text-darkPurple"
                />
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt>Tax</dt>
              <dd>
                <Price
                  amount={order.totalTax?.amount ?? '0'}
                  currencyCode={order.currencyCode}
                  className="text-sm font-semibold text-darkPurple"
                />
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-purple pt-3">
              <dt className="font-bold text-darkPurple">Total</dt>
              <dd>
                <Price
                  amount={order.totalPrice.amount}
                  currencyCode={order.totalPrice.currencyCode}
                  className="text-base font-bold text-darkPurple"
                />
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {order.statusPageUrl ? (
        <a
          href={order.statusPageUrl}
          target="_blank"
          rel="noreferrer"
          className="btn-dark mt-8 inline-block"
        >
          Track this order on Shopify
        </a>
      ) : null}
    </div>
  );
}
