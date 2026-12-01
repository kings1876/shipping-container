import { randomBytes } from 'node:crypto';
import { SITE_NAME } from '../../../lib/site';
import { SALES_EMAIL, emailShell, esc, mailConfig, sendMail } from '../../../lib/mail';
import { saveLead } from '../../../lib/leadStore';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type Json = Record<string, unknown>;

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const reply = (body: Json, status: number) => Response.json(body, { status, headers: { 'cache-control': 'no-store' } });

export async function POST(request: Request) {
  let data: Json;
  try {
    data = (await request.json()) as Json;
  } catch {
    return reply({ error: 'invalid-json' }, 400);
  }

  // Hidden honeypot field: real visitors never fill it in, bots do. Pretend success so they move on.
  if (str(data.website, 100)) return reply({ ok: true }, 200);

  const kind = data.kind === 'contact' ? 'contact' : 'quote';
  const name = str(data.name, 120);
  const email = str(data.email, 160);
  const phone = str(data.phone, 40);
  const ref = str(data.ref, 20) || `SC-${randomBytes(3).toString('hex').toUpperCase()}`;

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return reply({ error: 'invalid-email' }, 400);

  const fields: [string, string][] = [['Name', name], ['Email', email], ['Phone', phone]];
  let subject: string;

  if (kind === 'quote') {
    const zip = str(data.zip, 10);
    if (!name || phone.replace(/\D/g, '').length < 10 || !/^\d{5}$/.test(zip)) return reply({ error: 'invalid-fields' }, 400);
    fields.push(
      ['Delivery ZIP', zip],
      ['Unit', str(data.model, 160)],
      ['Quantity', str(data.quantity, 6)],
      ['Delivery method', str(data.delivery, 60)],
      ['Estimated total shown to customer', str(data.estimate, 40)],
      ['Notes', str(data.notes, 2000)],
    );
    subject = `Quote request ${ref} - ${str(data.model, 80)} (ZIP ${zip})`;
  } else {
    const message = str(data.message, 4000);
    if (!message) return reply({ error: 'invalid-fields' }, 400);
    fields.push(['Message', message]);
    subject = `Website inquiry ${ref}`;
  }

  const shown = fields.filter(([, v]) => v);

  // Save for the reply portal first (best effort: a missing database never blocks the email).
  const stored = await saveLead({
    id: ref,
    kind,
    name,
    email,
    phone,
    fields: shown,
    status: 'new',
    createdAt: new Date().toISOString(),
    replies: [],
  });

  const cfg = mailConfig();
  if (!cfg) return stored ? reply({ ok: true }, 200) : reply({ error: 'not-configured' }, 503);

  const text = shown.map(([k, v]) => `${k}: ${v}`).join('\n');
  const html = `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px;color:#111">${shown
    .map(([k, v]) => `<tr><td style="color:#555;vertical-align:top"><b>${esc(k)}</b></td><td>${esc(v).replace(/\n/g, '<br>')}</td></tr>`)
    .join('')}</table>`;

  try {
    await sendMail({ to: cfg.to, replyTo: email, subject, text, html });
  } catch {
    return stored ? reply({ ok: true }, 200) : reply({ error: 'send-failed' }, 502);
  }

  // Receipt for the customer, from the sales address. Failure here never fails the request.
  try {
    const hi = name ? `Hi ${esc(name.split(' ')[0])},` : 'Hi,';
    const what = kind === 'quote' ? 'quote request' : 'message';
    await sendMail({
      to: email,
      replyTo: SALES_EMAIL,
      subject: `We received your ${what} (${ref})`,
      text: `${name ? `Hi ${name.split(' ')[0]},` : 'Hi,'}\n\nThanks for contacting ${SITE_NAME}. We received your ${what} (ref ${ref}) and a member of our sales team will reply from ${SALES_EMAIL}, usually within one business day.\n\n${text}`,
      html: emailShell(
        'We received your request',
        `<p>${hi}</p><p>Thanks for contacting ${esc(SITE_NAME)}. We received your ${what} (ref <b>${esc(ref)}</b>) and a member of our sales team will reply from ${esc(SALES_EMAIL)}, usually within one business day.</p><p style="color:#475569;font-size:13px">A copy of what you sent:</p><table cellpadding="4" style="font-size:13px;color:#334155">${shown
          .map(([k, v]) => `<tr><td style="vertical-align:top"><b>${esc(k)}</b></td><td>${esc(v).replace(/\n/g, '<br>')}</td></tr>`)
          .join('')}</table>`,
      ),
    });
  } catch {
    /* receipt is a courtesy */
  }
  return reply({ ok: true }, 200);
}
