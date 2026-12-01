import nodemailer from 'nodemailer';
import { SITE_NAME } from '../../../lib/site';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type Json = Record<string, unknown>;

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const reply = (body: Json, status: number) => Response.json(body, { status, headers: { 'cache-control': 'no-store' } });

/** Mail settings come from environment variables; without them the route reports "not configured" instead of pretending to send. */
function mailConfig() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM, LEAD_EMAIL } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !LEAD_EMAIL) return null;
  return { host: SMTP_HOST, port: Number(SMTP_PORT) || 465, user: SMTP_USER, pass: SMTP_PASS, from: SMTP_FROM || SMTP_USER, to: LEAD_EMAIL };
}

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
  const ref = str(data.ref, 20);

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

  const cfg = mailConfig();
  if (!cfg) return reply({ error: 'not-configured' }, 503);

  const text = fields.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');
  const html = `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px;color:#111">${fields
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="color:#555;vertical-align:top"><b>${esc(k)}</b></td><td>${esc(v).replace(/\n/g, '<br>')}</td></tr>`)
    .join('')}</table>`;

  try {
    const transport = nodemailer.createTransport({
      host: cfg.host,
      port: cfg.port,
      secure: cfg.port === 465,
      auth: { user: cfg.user, pass: cfg.pass },
    });
    await transport.sendMail({
      from: `${SITE_NAME} website <${cfg.from}>`,
      to: cfg.to,
      replyTo: email,
      subject,
      text,
      html,
    });
  } catch {
    return reply({ error: 'send-failed' }, 502);
  }
  return reply({ ok: true }, 200);
}
