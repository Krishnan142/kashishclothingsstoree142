import { getCanonicalOrigin } from '@/lib/customer-account/config';
import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

// New customer accounts are created automatically by Shopify after the
// one-time-code sign-in, so there is no separate registration form.
export function GET(request: NextRequest) {
  const origin = getCanonicalOrigin(new URL(request.url).origin);
  return NextResponse.redirect(new URL('/account/login', origin));
}
