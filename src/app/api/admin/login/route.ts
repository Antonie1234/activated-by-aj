/**
 * /api/admin/login
 * POST   → verify password, set HttpOnly session cookie
 * GET    → check whether the current request already carries a valid session
 * DELETE → log out (clear the session cookie)
 */
import { NextRequest, NextResponse } from 'next/server';
import {
  ADMIN_COOKIE,
  ADMIN_COOKIE_MAX_AGE,
  adminConfigured,
  checkPassword,
  clearFailures,
  clientIp,
  isAuthedRequest,
  isLockedOut,
  makeSessionCookieValue,
  recordFailure,
} from '@/lib/adminAuth';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  return NextResponse.json({ authed: isAuthedRequest(req) });
}

export async function POST(req: NextRequest) {
  if (!adminConfigured()) {
    return NextResponse.json({ error: 'Admin login is not set up on this server.' }, { status: 503 });
  }

  const ip = clientIp(req);
  if (isLockedOut(ip)) {
    return NextResponse.json({ error: 'Too many attempts. Try again in 15 minutes.' }, { status: 429 });
  }

  const { password } = await req.json().catch(() => ({ password: '' })) as { password?: string };

  if (!password || typeof password !== 'string' || password.length > 200 || !checkPassword(password)) {
    recordFailure(ip);
    // Small delay makes automated guessing slower.
    await new Promise((r) => setTimeout(r, 800));
    return NextResponse.json({ error: 'Incorrect password.' }, { status: 401 });
  }

  clearFailures(ip);

  const res = NextResponse.json({ success: true });
  res.cookies.set(ADMIN_COOKIE, makeSessionCookieValue(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: ADMIN_COOKIE_MAX_AGE,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ success: true });
  res.cookies.set(ADMIN_COOKIE, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: 0,
  });
  return res;
}
