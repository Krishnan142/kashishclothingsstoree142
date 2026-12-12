import { getRequestOrigin } from '@/lib/customer-account/origin';
import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

// Passwords no longer exist, so any old reset link simply goes to sign-in.
export function GET(request: NextRequest) {
  const origin = getRequestOrigin(request);
  const url = new URL('/account/login', origin);
  url.searchParams.set('notice', 'passwordless');
  return NextResponse.redirect(url);
}