import { checkoutEnabled, priceOrder } from '../../../lib/checkout';
import { US_STATES } from '../../../data/deliveryRates';
import { SITE_URL } from '../../../lib/site';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const reply = (body: Record<string, unknown>, status: number) =>
  Response.json(body, { status, headers: { 'cache-control': 'no-store' } });

export async function POST(request: Request) {
  if (!checkoutEnabled()) return reply({ error: 'checkout-unavailable' }, 503);
  let data: Record<string, unknown>;
  try {
    data = (await request.json()) as Record<string, unknown>;
  } catch {
    return reply({ error: 'invalid-json' }, 400);
  }
  const slug = typeof data.slug === 'string' ? data.slug : '';
  const state = typeof data.state === 'string' ? data.state.toUpperCase() : '';
  if (!(state in US_STATES)) return reply({ error: 'invalid-state' }, 400);
  const order = priceOrder(slug, state, data.qty);
  if (!order) return reply({ error: 'not-available-for-checkout' }, 422);

  const { product, qty, unit, delivery } = order;
  const form = new URLSearchParams();
  form.set('mode', 'payment');
  form.set('line_items[0][quantity]', String(qty));
  form.set('line_items[0][price_data][currency]', 'usd');
  form.set('line_items[0][price_data][unit_amount]', String(unit * 100));
  form.set('line_items[0][price_data][product_data][name]', product.name.slice(0, 250));
  form.set('line_items[0][price_data][product_data][metadata][slug]', product.slug);
  form.set('shipping_address_collection[allowed_countries][0]', 'US');
  form.set('phone_number_collection[enabled]', 'true');
  form.set('shipping_options[0][shipping_rate_data][type]', 'fixed_amount');
  form.set('shipping_options[0][shipping_rate_data][fixed_amount][amount]', String(delivery * 100));
  form.set('shipping_options[0][shipping_rate_data][fixed_amount][currency]', 'usd');
  form.set('shipping_options[0][shipping_rate_data][display_name]', `Delivery to ${US_STATES[state]}`);
  form.set('metadata[slug]', product.slug);
  form.set('metadata[state]', state);
  form.set('metadata[qty]', String(qty));
  form.set('success_url', `${SITE_URL}/order/success/?session_id={CHECKOUT_SESSION_ID}`);
  form.set('cancel_url', `${SITE_URL}${product.path}`);

  const res = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: { authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`, 'content-type': 'application/x-www-form-urlencoded' },
    body: form,
  });
  const session = (await res.json()) as { url?: string };
  if (!res.ok || !session.url) return reply({ error: 'stripe-failed' }, 502);
  return reply({ url: session.url }, 200);
}
