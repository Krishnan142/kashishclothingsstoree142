import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';

import StatusBadge from '@/components/account/status-badge';
import Price from '@/components/common/price';
import {
  CustomerAccountAuthError,
  getCustomerAccount
} from '@/lib/customer-account/graphql';
import { requireCustomerAccountAccessToken } from '@/lib/customer-account/session';
import type { CustomerAccountCustomer } from '@/lib/customer-account/types';
import {
  formatOrderDate,
  getFulfillmentStatus,
  getOrderItemCount,
  getOrderPathId,
  getPaymentStatus
} from '@/lib/orders';
import LogoutButton from './logout-button';
import ProfileForm from './profile-form';

export const metadata: Metadata = {
  title: 'My Account'
};

export const dynamic = 'force-dynamic';

export default async function AccountPage() {
  const accessToken = requireCustomerAccountAccessToken('/account');

  let customer: CustomerAccountCustomer | null;

  try {
    customer = await getCustomerAccount(accessToken);
  } catch (error) {
    if (error instanceof CustomerAccountAuthError) {
      redirect('/account/login?error=session-expired');
    }

    throw error;
  }

  if (!customer) {
    redirect('/account/login?error=session-expired');
  }

  const orders = customer.orders.edges.map(({ node }) => node);
  const name = customer.displayName || customer.firstName || 'Welcome';
  const email = customer.emailAddress?.emailAddress;

  return (
    <div>
      <div className="flex flex-col gap-6 border-b border-purple pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple">My Account</p>
          <h1 className="mt-2 font-lora text-[clamp(32px,24px_+_2vw,44px)] font-bold text-darkPurple">
            {name}
          </h1>
          {email ? <p className="mt-1 text-darkPurple">{email}</p> : null}
        </div>
        <LogoutButton />
      </div>

      <div className="mt-10">
        <h2 className="font-lora text-2xl font-bold text-darkPurple">Profile details</h2>
        <p className="mt-2 text-sm text-darkPurple">Update the name on your account.</p>
        <ProfileForm
          firstName={customer.firstName || ''}
          lastName={customer.lastName || ''}
          email={email || undefined}
        />
      </div>

      <div className="mt-10">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-lora text-2xl font-bold text-darkPurple">Order history</h2>
          <span className="text-sm font-semibold text-darkPurple">
            {orders.length} {orders.length === 1 ? 'order' : 'orders'}
          </span>
        </div>

        {orders.length === 0 ? (
          <div className="mt-6 rounded-[12px] border border-dashed border-purple p-10 text-center">
            <p className="font-lora text-xl font-bold text-darkPurple">No orders yet</p>
            <p className="mt-2 text-darkPurple">When you place an order it will appear here.</p>
            <Link href="/search" className="btn-dark mt-6 inline-block">
              Start shopping
            </Link>
          </div>
        ) : (
          <ul className="mt-6 flex flex-col gap-4">
            {orders.map((order) => {
              const payment = getPaymentStatus(order);
              const fulfillment = getFulfillmentStatus(order);

              return (
                <li
                  key={order.id}
                  className="rounded-[12px] border border-purple/60 bg-white p-5 transition-shadow hover:shadow-md"
                >
                  <Link
                    href={`/account/orders/${getOrderPathId(order)}`}
                    className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
                  >
                    <div>
                      <p className="font-lora text-xl font-bold text-darkPurple">{order.name}</p>
                      <p className="mt-1 text-sm text-darkPurple">
                        {formatOrderDate(order.processedAt)} · {getOrderItemCount(order)}{' '}
                        {getOrderItemCount(order) === 1 ? 'item' : 'items'}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <StatusBadge {...payment} />
                      <StatusBadge {...fulfillment} />
                    </div>

                    <Price
                      amount={order.totalPrice.amount}
                      currencyCode={order.totalPrice.currencyCode}
                      className="text-lg font-bold text-darkPurple md:text-right"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}