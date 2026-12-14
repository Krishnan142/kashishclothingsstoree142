'use client';

import { useFormState } from 'react-dom';
import { FormField, SubmitButton } from '@/components/account/form';
import { updateProfileAction, type ProfileActionState } from './actions';

export default function ProfileForm({
  firstName,
  lastName,
  email
}: {
  firstName: string;
  lastName: string;
  email?: string;
}) {
  const [state, formAction] = useFormState<ProfileActionState, FormData>(updateProfileAction, null);

  return (
    <form action={formAction} className="mt-6 rounded-[12px] border border-purple/60 bg-white p-6">
      <div className="grid gap-5 md:grid-cols-2">
        <FormField
          label="First name"
          name="firstName"
          autoComplete="given-name"
          required={false}
          defaultValue={firstName}
          placeholder="First name"
        />
        <FormField
          label="Last name"
          name="lastName"
          autoComplete="family-name"
          required={false}
          defaultValue={lastName}
          placeholder="Last name"
        />
      </div>

      <div className="mt-5">
        <label className="text-sm font-semibold text-darkPurple">Email</label>
        <input
          type="email"
          value={email || ''}
          disabled
          readOnly
          className="mt-2 w-full rounded-[8px] border border-purple/30 bg-lightPurple/20 px-4 py-3 text-base text-darkPurple/70"
        />
        <p className="mt-2 text-xs font-normal text-darkPurple/70">
          Your email is managed by your Shopify sign-in and can&apos;t be changed here.
        </p>
      </div>

      {state?.message ? (
        <p
          role="status"
          className={`mt-4 rounded-[8px] px-4 py-3 text-sm font-semibold ${
            state.ok ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'
          }`}
        >
          {state.message}
        </p>
      ) : null}

      <div className="mt-5 md:max-w-[220px]">
        <SubmitButton>Save changes</SubmitButton>
      </div>
    </form>
  );
}
