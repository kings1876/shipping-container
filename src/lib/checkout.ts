import { DELIVERY_RATES } from '../data/deliveryRates';
import { PRODUCT_BY_SLUG } from '../data/products';
import { ONLINE_ORDERING } from './orderingSwitch';

export const MAX_QTY = 10;

/** Server-side switch: online ordering runs only when explicitly enabled. */
export const checkoutEnabled = () => ONLINE_ORDERING && process.env.CHECKOUT_ENABLED === 'true';

/** Prices always come from our own data, never from the browser. */
export function priceOrder(slug: string, state: string, qtyRaw: unknown) {
  const product = PRODUCT_BY_SLUG[slug];
  const qty = Math.min(MAX_QTY, Math.max(1, Math.floor(Number(qtyRaw)) || 1));
  const rate = DELIVERY_RATES[state];
  if (!product || product.noindex || rate === undefined) return null;
  return { product, qty, unit: product.priceFrom, delivery: rate * qty, total: product.priceFrom * qty + rate * qty };
}
