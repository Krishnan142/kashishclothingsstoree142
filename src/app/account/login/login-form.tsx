'use client';

import { FormField, SubmitButton } from '@/components/account/form';
import { startLoginAction } from '../actions';

export default function LoginForm({ returnTo }: { returnTo: string }) {
  return (
    <form action={startLoginAction} className="flex flex-col gap-5">
      <input type="hidden" name="next" value={returnTo} />

      <FormField
        name="email"
        label="Email"
        type="email"
        autoComplete="email"
        required={false}
        placeholder="you@example.com"
        hint="Optional - we'll pre-fill it on Shopify's secure sign-in page."
      />

      <SubmitButton>Continue with email</SubmitButton>

      <p className="text-center text-xs leading-relaxed text-darkPurple/70">
        You&apos;ll be redirected to Shopify to verify your email with a one-time code. We
        never see or store a password.
      </p>
    </form>
  );
}