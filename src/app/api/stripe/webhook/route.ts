import { createHmac, timingSafeEqual } from 'node:crypto';
import { SITE_NAME } from '../../../../lib/site';
import { SALES_EMAIL, emailShell, esc, mailConfig, sendMail } from '../../../../lib/mail';
import { getLead, saveLead } from '../../../../lib/leadStore';
import { US_STATES } from '../../../../data/deliveryRates';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** Verifies the Stripe signature header against the raw body (5 minute tolerance). */
function verify(raw: string, header: string | null, secret: string) {
  if (!header) return false;
  const parts = Object.fromEntries(header.split(',').map((p) => p.split('=') as [string, string]));
  const t = parts.t;
  const sig = parts.v1;
  if (!t || !sig || Math.abs(Date.now() / 1000 - Number(t)) > 300) return false;
  const expected = createHmac('sha256', secret).update(`${t}.${raw}`).digest('hex');
  const a = Buffer.from(expected);
  const b = Buffer.from(sig);
  return a.length === b.length && timingSafeEqual(a, b);
}

type Ship = { name?: string; address?: Record<string, string> };
type Session = {
  id: string;
  amount_total?: number;
  payment_status?: string;
  metadata?: Record<string, string>;
  customer_details?: { name?: string; email?: string; phone?: string };
  shipping_details?: Ship;
  collected_information?: { shipping_details?: Ship };
};

export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return Response.json({ error: 'not-configured' }, { status: 503 });
  const raw = await request.text();
  if (!verify(raw, request.headers.get('stripe-signature'), secret)) {
    return Response.json({ error: 'bad-signature' }, { status: 400 });
  }

  const event = JSON.parse(raw) as { type: string; data: { object: Session } };
  if (event.type !== 'checkout.session.completed' && event.type !== 'checkout.session.async_payment_succeeded') {
    return Response.json({ ok: true });
  }
  const s = event.data.object;
  if (s.payment_status && s.payment_status !== 'paid') return Response.json({ ok: true });

  const id = `ORD-${s.id.slice(-8).toUpperCase()}`;
  if (await getLead(id)) return Response.json({ ok: true }); // already processed (Stripe retries)

  const ship = s.shipping_details ?? s.collected_information?.shipping_details;
  const a = ship?.address ?? {};
  const addr = [a.line1, a.line2, a.city, a.state, a.postal_code].filter(Boolean).join(', ');
  const m = s.metadata ?? {};
  const mismatch =
    a.state && m.state && a.state !== m.state
      ? `CHECK: shipping state ${a.state} differs from the state priced (${m.state}). Confirm delivery cost with the customer.`
      : '';
  const total = `$${((s.amount_total ?? 0) / 100).toLocaleString('en-US', { minimumFractionDigits: 2 })}`;
  const name = s.customer_details?.name || ship?.name || '';
  const email = s.customer_details?.email || '';
  const phone = s.customer_details?.phone || '';
  const fields = (
    [
      ['Name', name],
      ['Email', email],
      ['Phone', phone],
      ['Product', m.slug || ''],
      ['Quantity', m.qty || '1'],
      ['Delivery state priced', m.state ? `${m.state} (${US_STATES[m.state] ?? ''})` : ''],
      ['Delivery address', addr],
      ['Paid total', total],
      ['Stripe session', s.id],
      ['Attention', mismatch],
    ] as [string, string][]
  ).filter(([, v]) => v);

  await saveLead({ id, kind: 'order', name, email, phone, fields, status: 'new', createdAt: new Date().toISOString(), replies: [] });

  const cfg = mailConfig();
  if (cfg) {
    const text = fields.map(([k, v]) => `${k}: ${v}`).join('\n');
    const rows = (list: [string, string][]) =>
      list.map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(v)}</td></tr>`).join('');
    try {
      await sendMail({
        to: cfg.to,
        replyTo: email || undefined,
        subject: `PAID ORDER ${id} - ${m.slug} (${total})`,
        text,
        html: `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px">${rows(fields)}</table>`,
      });
    } catch {
      /* the order is already stored */
    }
    if (email) {
      try {
        await sendMail({
          to: email,
          replyTo: SALES_EMAIL,
          subject: `Your ${SITE_NAME} order ${id}`,
          text: `Thanks for your order ${id} (${total}). We will contact you from ${SALES_EMAIL} to schedule delivery.\n\n${text}`,
          html: emailShell(
            'Order received',
            `<p>Thanks for your order <b>${esc(id)}</b> (${esc(total)}).</p><p>We will contact you from ${esc(SALES_EMAIL)} to schedule delivery.</p><table cellpadding="4" style="font-size:13px">${rows(fields.filter(([k]) => k !== 'Attention'))}</table>`,
          ),
        });
      } catch {
        /* courtesy email */
      }
    }
  }
  return Response.json({ ok: true });
}
