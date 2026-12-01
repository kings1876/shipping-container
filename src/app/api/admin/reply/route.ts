import { checkAdminPasscode } from '../../../../lib/adminAuth';
import { getLead, markReplied } from '../../../../lib/leadStore';
import { SALES_EMAIL, emailShell, esc, mailConfig, sendMail } from '../../../../lib/mail';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const headers = { 'cache-control': 'no-store' };
const fail = (error: string, status: number) => Response.json({ ok: false, error }, { status, headers });

/** Sends a plain-text reply to a lead from the sales address (copy to the sales inbox) and marks the lead replied. */
export async function POST(request: Request) {
  const denied = checkAdminPasscode(request);
  if (denied) return denied;

  let data: { id?: string; subject?: string; body?: string };
  try {
    data = await request.json();
  } catch {
    return fail('invalid-json', 400);
  }
  const subject = (data.subject || '').trim().slice(0, 200);
  const body = (data.body || '').trim().slice(0, 8000);
  const lead = data.id ? await getLead(data.id) : null;
  if (!lead) return fail('lead-not-found', 404);
  if (!subject || !body) return fail('invalid-fields', 400);
  if (!mailConfig()) return fail('mail-not-configured', 503);

  const html = emailShell(
    'Reply from our sales team',
    `<p style="white-space:pre-wrap;margin:0">${esc(body)}</p>`,
  );
  try {
    await sendMail({ to: lead.email, bcc: SALES_EMAIL, replyTo: SALES_EMAIL, subject, text: `${body}\n\n-- \nSteelridge Containers\n${SALES_EMAIL}`, html });
  } catch {
    return fail('send-failed', 502);
  }
  await markReplied(lead.id, { subject, body, sentAt: new Date().toISOString() });
  return Response.json({ ok: true }, { headers });
}
