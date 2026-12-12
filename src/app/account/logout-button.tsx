'use client';

import { logoutAction } from './actions';

export default function LogoutButton() {
  return (
    <form action={logoutAction}>
      <button
        type="submit"
        className="rounded-[8px] border border-purple px-6 py-3 text-sm font-semibold text-darkPurple transition-colors hover:bg-purple hover:text-white"
      >
        Sign out
      </button>
    </form>
  );
}