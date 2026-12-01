import { timingSafeEqual } from 'node:crypto';

/** Call first in every admin route. 503 when ADMIN_PASSCODE is unset (never open), 401 when wrong, null when OK. */
export function checkAdminPasscode(request: Request): Response | null {
  const expected = process.env.ADMIN_PASSCODE;
  const headers = { 'cache-control': 'no-store' };
  if (!expected) return Response.json({ ok: false, error: 'admin-not-configured' }, { status: 503, headers });
  const given = Buffer.from(request.headers.get('x-admin-passcode') || '');
  const want = Buffer.from(expected);
  if (given.length !== want.length || !timingSafeEqual(given, want)) {
    return Response.json({ ok: false, error: 'unauthorized' }, { status: 401, headers });
  }
  return null;
}
