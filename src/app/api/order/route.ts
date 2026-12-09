import { randomBytes } from 'node:crypto';
import { SITE_NAME } from '../../../lib/site';
import { SALES_EMAIL, emailShell, esc, mailConfig, sendMail } from '../../../lib/mail';
import { saveLead } from '../../../lib/leadStore';
import { checkoutEnabled, priceOrder } from '../../../lib/checkout';
import { PAYMENT_METHODS } from '../../../lib/payments';
import { buildTimeNote, isBuiltToOrder } from '../../../lib/leadTime';
import { US_STATES } from '../../../data/deliveryRates';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type Json = Record<string, unknown>;
const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const reply = (body: Json, status: number) => Response.json(body, { status, headers: { 'cache-control': 'no-store' } });
const usd = (n: number) => `$${n.toLocaleString('en-US')}`;

/** Order now, pay after: the order is saved and emailed; payment details are sent by our team from /admin/. */
export async function POST(request: Request) {
  if (!checkoutEnabled()) return reply({ error: 'checkout-unavailable' }, 503);
  let data: Json;
  try {
    data = (await request.json()) as Json;
  } catch {
    return reply({ error: 'invalid-json' }, 400);
  }
  if (str(data.website, 100)) return reply({ ok: true }, 200); // honeypot

  const name = str(data.name, 120);
  const email = str(data.email, 160);
  const phone = str(data.phone, 40);
  const street = str(data.street, 160);
  const city = str(data.city, 80);
  const zip = str(data.zip, 10);
  const state = str(data.state, 2).toUpperCase();
  if (!name || !street || !city || !(state in US_STATES) || !/^\d{5}$/.test(zip)) return reply({ error: 'invalid-fields' }, 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || phone.replace(/\D/g, '').length < 10) return reply({ error: 'invalid-fields' }, 400);

  const order = priceOrder(str(data.slug, 200), state, data.qty);
  if (!order) return reply({ error: 'not-available-for-checkout' }, 422);
  const { product, qty, unit, delivery, total } = order;

  const id = `ORD-${randomBytes(3).toString('hex').toUpperCase()}`;
  const fields: [string, string][] = [
    ['Name', name],
    ['Email', email],
    ['Phone', phone],
    ['Product', product.name],
    ['Quantity', String(qty)],
    ['Unit price', usd(unit)],
    ['Delivery', delivery === 0 ? 'Free' : usd(delivery)],
    ['Order total (before sales tax)', usd(total)],
    ['Delivery address', `${street}, ${city}, ${state} ${zip}`],
    ['Payment', 'Awaiting payment: send payment details'],
  ];
  if (isBuiltToOrder(product)) fields.push(['Lead time', buildTimeNote]);

  const stored = await saveLead({ id, kind: 'order', name, email, phone, fields, status: 'new', createdAt: new Date().toISOString(), replies: [] });
  const cfg = mailConfig();
  if (!cfg) return stored ? reply({ ok: true, id }, 200) : reply({ error: 'not-configured' }, 503);

  const text = fields.map(([k, v]) => `${k}: ${v}`).join('\n');
  const rows = fields.map(([k, v]) => `<tr><td style="vertical-align:top"><b>${esc(k)}</b></td><td>${esc(v)}</td></tr>`).join('');
  try {
    await sendMail({
      to: cfg.to,
      replyTo: email,
      subject: `NEW ORDER ${id} - ${product.name} (${usd(total)}) awaiting payment`,
      text,
      html: `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px">${rows}</table>`,
    });
  } catch {
    return stored ? reply({ ok: true, id }, 200) : reply({ error: 'send-failed' }, 502);
  }

  try {
    const methods = PAYMENT_METHODS.join(', ');
    await sendMail({
      to: email,
      replyTo: SALES_EMAIL,
      subject: `Your ${SITE_NAME} order ${id}`,
      text: `Hi ${name.split(' ')[0]},\n\nThanks for your order ${id}, total ${usd(total)} before sales tax. We accept ${methods}. We will email you the payment details within one business day, including any sales tax for your delivery ZIP code. Your order is confirmed once payment is received, and we will then schedule delivery.\n\n${text}`,
      html: emailShell(
        'Order received',
        `<p>Hi ${esc(name.split(' ')[0])},</p><p>Thanks for your order <b>${esc(id)}</b>, total <b>${esc(usd(total))}</b> before sales tax.</p><p>We accept ${esc(methods)}. We will email you the payment details within one business day, including any sales tax for your delivery ZIP code. Your order is confirmed once payment is received, and we will then schedule delivery.</p><table cellpadding="4" style="font-size:13px;color:#334155">${rows}</table>`,
      ),
    });
  } catch {
    /* courtesy email */
  }
  return reply({ ok: true, id }, 200);
}
