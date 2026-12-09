'use client';

import { useMemo, useState } from 'react';
import { ShoppingBag } from 'lucide-react';

interface BuyBoxProps {
  slug: string;
  price: number;
  /** State code -> delivery price per unit. Only listed states can order online. */
  rates: Record<string, number>;
  stateNames: Record<string, string>;
  methods: readonly string[];
}

const usd = (n: number) => `$${n.toLocaleString('en-US')}`;
const field =
  'mt-1 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900';

export function BuyBox({ slug, price, rates, stateNames, methods }: BuyBoxProps) {
  const [state, setState] = useState('');
  const [qty, setQty] = useState(1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState('');
  const states = useMemo(() => Object.keys(rates).sort((a, b) => stateNames[a].localeCompare(stateNames[b])), [rates, stateNames]);

  const delivery = state ? rates[state] * qty : null;
  const total = delivery === null ? null : price * qty + delivery;

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/order', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ slug, state, qty, ...Object.fromEntries(form) }),
      });
      const data = (await res.json()) as { id?: string; error?: string };
      if (!res.ok) throw new Error(data.error || 'failed');
      setDone(data.id || 'received');
    } catch (err) {
      setError(
        err instanceof Error && err.message === 'invalid-fields'
          ? 'Please check your details and try again.'
          : 'Online ordering is unavailable right now. Please request a delivered quote instead.',
      );
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div className="mt-6 rounded-lg border border-green-300 bg-green-50 p-4 text-sm text-slate-800">
        <p className="font-semibold text-slate-900">Order received{done !== 'received' ? `: ${done}` : ''}</p>
        <p className="mt-1">
          We emailed you a confirmation. We will send the payment details within one business day. Your order is confirmed once
          payment is received, and we will then schedule delivery.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-3">
      <div className="grid grid-cols-3 gap-3">
        <label className="col-span-2 text-xs font-medium text-slate-700">
          Delivery state
          <select value={state} onChange={(e) => setState(e.target.value)} required className={field}>
            <option value="">Select your state</option>
            {states.map((c) => (
              <option key={c} value={c}>
                {stateNames[c]}
              </option>
            ))}
          </select>
        </label>
        <label className="text-xs font-medium text-slate-700">
          Qty
          <select value={qty} onChange={(e) => setQty(Number(e.target.value))} className={field}>
            {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
      </div>

      <dl className="text-sm text-slate-700 space-y-1">
        <div className="flex justify-between">
          <dt>{qty > 1 ? `${qty} × ${usd(price)}` : 'Price'}</dt>
          <dd className="font-mono tabular-nums">{usd(price * qty)}</dd>
        </div>
        <div className="flex justify-between">
          <dt>Delivery</dt>
          <dd className="font-mono tabular-nums">{delivery === null ? 'Choose a state' : delivery === 0 ? 'Free' : usd(delivery)}</dd>
        </div>
        <div className="flex justify-between border-t border-slate-200 pt-1 font-semibold text-slate-900">
          <dt>Total</dt>
          <dd className="font-mono tabular-nums">{total === null ? '' : usd(total)}</dd>
        </div>
      </dl>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="text-xs font-medium text-slate-700">
          Full name
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="text-xs font-medium text-slate-700">
          Phone
          <input name="phone" type="tel" required autoComplete="tel" className={field} />
        </label>
        <label className="text-xs font-medium text-slate-700 sm:col-span-2">
          Email
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
        <label className="text-xs font-medium text-slate-700 sm:col-span-2">
          Delivery street address
          <input name="street" required autoComplete="street-address" className={field} />
        </label>
        <label className="text-xs font-medium text-slate-700">
          City
          <input name="city" required autoComplete="address-level2" className={field} />
        </label>
        <label className="text-xs font-medium text-slate-700">
          ZIP code
          <input name="zip" required inputMode="numeric" pattern="\d{5}" maxLength={5} autoComplete="postal-code" className={field} />
        </label>
      </div>
      {/* Honeypot: real visitors never see or fill this. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <button
        type="submit"
        disabled={!state || busy}
        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <ShoppingBag className="h-4 w-4" aria-hidden="true" />
        {busy ? 'Placing order…' : 'Place order'}
      </button>
      <p className="text-xs text-slate-500">
        Payment methods: {methods.join(', ')}. You pay after ordering: we email the payment details within one business day, and
        delivery is scheduled once payment is received. Prices exclude sales tax, which is calculated from your delivery ZIP code and added to the payment details.
      </p>
      {error && <p className="text-xs text-red-700">{error}</p>}
    </form>
  );
}
