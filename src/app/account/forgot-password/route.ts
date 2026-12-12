import { getCanonicalOrigin } from '@/lib/customer-account/config';
import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

// Customer accounts are passwordless now, so there is nothing to recover.
// Old bookmarks and emails are sent to the one-time-code sign-in instead.
export function GET(request: NextRequest) {
  const origin = getCanonicalOrigin(new URL(request.url).origin);
  const url = new URL('/account/login', origin);
  url.searchParams.set('notice', 'passwordless');
  return NextResponse.redirect(url);
}
