import crypto from 'crypto';
import type { NextRequest } from 'next/server';

// Server-only admin auth.
//
// Both values MUST be set as environment variables (locally in .env.local, and
// in Vercel → Project → Settings → Environment Variables). There are no
// fallback values in code: if either is missing, admin login is switched off
// rather than falling back to a password anyone could read on GitHub.
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? '';
const ADMIN_SECRET   = process.env.ADMIN_AUTH_SECRET ?? '';

export const ADMIN_COOKIE = 'activated_admin_session';
export const ADMIN_COOKIE_MAX_AGE = 60 * 60 * 8; // 8 hours

export function adminConfigured(): boolean {
  return ADMIN_PASSWORD.length >= 8 && ADMIN_SECRET.length >= 16;
}

function sign(payload: string): string {
  // The password is part of the key, so changing it logs out every session.
  return crypto.createHmac('sha256', `${ADMIN_SECRET}:${ADMIN_PASSWORD}`).update(payload).digest('hex');
}

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && crypto.timingSafeEqual(ab, bb);
}

export function checkPassword(password: string): boolean {
  if (!adminConfigured()) return false;
  // Hash both sides first so the comparison is constant-time whatever the length.
  const a = crypto.createHash('sha256').update(password).digest('hex');
  const b = crypto.createHash('sha256').update(ADMIN_PASSWORD).digest('hex');
  return safeEqual(a, b);
}

// Session cookie = "<expiry>.<signature>": it stops working after 8 hours
// even if someone copies it.
export function makeSessionCookieValue(): string {
  const expires = String(Date.now() + ADMIN_COOKIE_MAX_AGE * 1000);
  return `${expires}.${sign(expires)}`;
}

export function isAuthedRequest(req: NextRequest): boolean {
  if (!adminConfigured()) return false;
  const cookie = req.cookies.get(ADMIN_COOKIE)?.value;
  if (!cookie) return false;
  const [expires, signature] = cookie.split('.');
  if (!expires || !signature) return false;
  if (!/^\d+$/.test(expires) || Number(expires) < Date.now()) return false;
  return safeEqual(signature, sign(expires));
}

// ── Login rate limit ─────────────────────────────────────────────────────────
// 5 failed attempts per IP per 15 minutes. Kept in memory, so it is per server
// instance: it slows down password guessing rather than stopping it outright.
const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILS = 5;
const fails = new Map<string, { count: number; first: number }>();

export function clientIp(req: NextRequest): string {
  return req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
}

export function isLockedOut(ip: string): boolean {
  const entry = fails.get(ip);
  if (!entry) return false;
  if (Date.now() - entry.first > WINDOW_MS) {
    fails.delete(ip);
    return false;
  }
  return entry.count >= MAX_FAILS;
}

export function recordFailure(ip: string): void {
  const entry = fails.get(ip);
  if (!entry || Date.now() - entry.first > WINDOW_MS) {
    fails.set(ip, { count: 1, first: Date.now() });
  } else {
    entry.count += 1;
  }
}

export function clearFailures(ip: string): void {
  fails.delete(ip);
}
