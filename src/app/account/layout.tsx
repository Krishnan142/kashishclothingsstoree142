import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'My Account',
  description: 'Sign in to view your orders and account details.',
  robots: { index: false, follow: false }
};

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[1000px] px-4 py-12 md:px-8 md:py-16">{children}</div>
  );
}
