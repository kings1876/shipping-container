import { checkAdminPasscode } from '../../../../lib/adminAuth';
import { deleteLead, isStoreConfigured, listLeads } from '../../../../lib/leadStore';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const headers = { 'cache-control': 'no-store' };

export async function GET(request: Request) {
  const denied = checkAdminPasscode(request);
  if (denied) return denied;
  if (!isStoreConfigured()) return Response.json({ ok: true, configured: false, leads: [] }, { headers });
  return Response.json({ ok: true, configured: true, leads: await listLeads() }, { headers });
}

export async function DELETE(request: Request) {
  const denied = checkAdminPasscode(request);
  if (denied) return denied;
  const id = new URL(request.url).searchParams.get('id') || '';
  if (!/^[A-Za-z0-9-]{3,24}$/.test(id)) return Response.json({ ok: false, error: 'invalid-id' }, { status: 400, headers });
  await deleteLead(id);
  return Response.json({ ok: true }, { headers });
}
