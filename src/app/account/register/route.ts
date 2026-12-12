import { getRequestOrigin } from '@/lib/customer-account/origin';
import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

// New customer accounts are created automatically by Shopify after the
// one-time-code sign-in, so there is no separate registration form.
export function GET(request: NextRequest) {
  const origin = getRequestOrigin(request);
  return NextResponse.redirect(new URL('/account/login', origin));
}