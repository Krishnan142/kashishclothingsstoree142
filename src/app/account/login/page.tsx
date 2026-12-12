import {
  getCanonicalOrigin,
  getRedirectUri,
  getRequestOrigin,
  isCustomerAccountsConfigured
} from '@/lib/customer-account/config';
import { safeReturnPath } from '@/lib/customer-account/session';
import { FormField, SubmitButton } from '@/components/account/form';
import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';

import { startLoginAction } from '../actions';

export const metadata: Metadata = {
  title: 'Sign In'
};

export const dynamic = 'force-dynamic';

const errorMessages: Record<string, string> = {
  'session-expired': 'Your session expired. Please sign in again.',
  'invalid-state': 'Sign-in was interrupted. Please try again.',
  'sign-in-failed': "We couldn't complete sign-in. Please try again.",
  'access-denied': 'Sign-in was cancelled.',
  config: 'Sign-in is not available right now. Please try again later.'
};

const noticeMessages: Record<string, string> = {
  passwordless:
    'Passwords are no longer used. Every sign-in is verified with a one-time email code.'
};

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

export default function LoginPage({
  searchParams
}: {
  searchParams?: { [key: string]: string | string[] | undefined };
}) {
  const configured = isCustomerAccountsConfigured();
  const origin = getRequestOrigin();
  const canonicalOrigin = getCanonicalOrigin(origin);
  const returnTo = safeReturnPath(first(searchParams?.next));
  const errorCode = first(searchParams?.error);
  const noticeCode = first(searchParams?.notice);

  // Keep the whole OAuth round-trip on one host. If this page is opened on
  // localhost while the registered callback lives on a tunnel/public domain,
  // Shopify would send the customer back to the tunnel without the state cookie
  // written here, which surfaces as "Sign-in was interrupted".
  if (configured && origin && canonicalOrigin && canonicalOrigin !== origin) {
    const target = new URL('/account/login', canonicalOrigin);
    target.searchParams.set('next', returnTo);

    if (errorCode) {
      target.searchParams.set('error', errorCode);
    }

    if (noticeCode) {
      target.searchParams.set('notice', noticeCode);
    }

    redirect(target.toString());
  }

  const callbackUrl = getRedirectUri(origin);
  const error = errorCode ? errorMessages[errorCode] || errorMessages['sign-in-failed'] : undefined;
  const notice = noticeCode ? noticeMessages[noticeCode] : undefined;

  return (
    <div className="mx-auto w-full max-w-[460px]">
      <h1 className="text-center font-lora text-[clamp(30px,22px_+_2vw,40px)] font-bold text-darkPurple">
        Sign in
      </h1>
      <p className="mt-3 text-center text-darkPurple">
        Continue to Shopify&apos;s secure sign-in. We&apos;ll email you a one-time code — no
        password needed.
      </p>

      {notice ? (
        <p className="mt-6 rounded-[8px] bg-lightPurple/40 px-4 py-3 text-center text-sm text-darkPurple">
          {notice}
        </p>
      ) : null}

      {error ? (
        <p
          role="status"
          className="mt-6 rounded-[8px] bg-red-50 px-4 py-3 text-center text-sm font-semibold text-red-600"
        >
          {error}
        </p>
      ) : null}

      <div className="mt-8 rounded-[12px] border border-purple/60 bg-white p-6 shadow-sm md:p-8">
        {configured ? (
          <form action={startLoginAction} className="flex flex-col gap-5">
            <input type="hidden" name="next" value={returnTo} />

            <FormField
              name="email"
              label="Email"
              type="email"
              autoComplete="email"
              required={false}
              placeholder="you@example.com"
              hint="Optional — we'll pre-fill it on Shopify's secure sign-in page."
            />

            <SubmitButton>Continue with email</SubmitButton>

            <p className="text-center text-xs leading-relaxed text-darkPurple/70">
              You&apos;ll be redirected to Shopify to verify your email with a one-time code. We
              never see or store a password.
            </p>
          </form>
        ) : (
          <div className="flex flex-col gap-4 text-center">
            <p className="font-lora text-xl font-bold text-darkPurple">
              Sign-in is temporarily unavailable
            </p>
            <p className="text-sm text-darkPurple">
              Customer sign-in hasn&apos;t been connected to this store yet. Please try again
              later.
            </p>

            {process.env.NODE_ENV !== 'production' ? (
              <div className="mt-2 rounded-[8px] border border-dashed border-purple/70 bg-lightPurple/20 p-4 text-left text-xs leading-relaxed text-darkPurple">
                <p className="mb-2 font-semibold">Store owner setup</p>
                <p>
                  Add <code className="font-mono">SHOPIFY_CUSTOMER_ACCOUNT_CLIENT_ID</code> to your
                  environment from Shopify Admin → Sales channels → Headless → Customer Account
                  API.
                </p>
                <p className="mt-2">Register this callback URL exactly:</p>
                <code className="mt-1 block break-all rounded bg-white px-2 py-1 font-mono">
                  {callbackUrl}
                </code>
                <p className="mt-2">
                  Place the client ID and callback URL in{' '}
                  <code className="font-mono">.env.local</code>, then restart the app.
                </p>
              </div>
            ) : null}
          </div>
        )}
      </div>

      <p className="mt-6 text-center text-sm text-darkPurple">
        No separate sign-up is needed — your account is created automatically the first time you
        sign in.{' '}
        <Link href="/" className="font-semibold underline hover:text-purple">
          Keep shopping
        </Link>
      </p>
    </div>
  );
}
