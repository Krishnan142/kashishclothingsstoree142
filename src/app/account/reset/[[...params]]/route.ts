import { getCanonicalOrigin } from '@/lib/customer-account/config';
import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

// Passwords no longer exist, so any old reset link simply goes to sign-in.
export function GET(request: NextRequest) {
  const origin = getCanonicalOrigin(new URL(request.url).origin);
  const url = new URL('/account/login', origin);
  url.searchParams.set('notice', 'passwordless');
  return NextResponse.redirect(url);
}
