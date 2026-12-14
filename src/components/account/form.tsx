'use client';

import { useId } from 'react';
import { useFormStatus } from 'react-dom';

const inputClassName =
  'w-full rounded-[8px] border border-purple/60 bg-white px-4 py-3 text-base font-normal text-veryDarkPurple outline-none transition-all placeholder:text-purple focus:border-purple focus:ring-2 focus:ring-purple/30';

export function FormField({
  label,
  name,
  type = 'text',
  autoComplete,
  required = true,
  minLength,
  placeholder,
  defaultValue,
  hint
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  minLength?: number;
  placeholder?: string;
  defaultValue?: string;
  hint?: string;
}) {
  const id = useId();

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-semibold text-darkPurple">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        minLength={minLength}
        placeholder={placeholder}
        defaultValue={defaultValue}
        className={inputClassName}
      />
      {hint ? <p className="text-xs font-normal text-darkPurple/70">{hint}</p> : null}
    </div>
  );
}

export function SubmitButton({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      aria-disabled={pending}
      className="btn-dark w-full disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? 'Please wait...' : children}
    </button>
  );
}
