'use client';

import { useMemo, useState } from 'react';
import { Lock } from 'lucide-react';

interface BuyBoxProps {
  slug: string;
  price: number;
  /** State code -> delivery price per unit. Only listed states can check out online. */
  rates: Record<string, number>;
  stateNames: Record<string, string>;
}

const usd = (n: number) => `$${n.toLocaleString('en-US')}`;

export function BuyBox({ slug, price, rates, stateNames }: BuyBoxProps) {
  const [state, setState] = useState('');
  const [qty, setQty] = useState(1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const states = useMemo(() => Object.keys(rates).sort((a, b) => stateNames[a].localeCompare(stateNames[b])), [rates, stateNames]);

  const delivery = state ? rates[state] * qty : null;
  const total = delivery === null ? null : price * qty + delivery;

  async function buy() {
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ slug, state, qty }),
      });
      const data = (await res.json()) as { url?: string };
      if (!res.ok || !data.url) throw new Error('failed');
      window.location.href = data.url;
    } catch {
      setError('Checkout is unavailable right now. Please request a delivered quote instead.');
      setBusy(false);
    }
  }

  return (
    <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-3">
      <div className="grid grid-cols-3 gap-3">
        <label className="col-span-2 text-xs font-medium text-slate-700">
          Delivery state
          <select
            value={state}
            onChange={(e) => setState(e.target.value)}
            className="mt-1 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
          >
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
          <select
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
            className="mt-1 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
          >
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

      <button
        type="button"
        onClick={buy}
        disabled={!state || busy}
        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Lock className="h-4 w-4" aria-hidden="true" />
        {busy ? 'Opening secure checkout…' : 'Buy now'}
      </button>
      <p className="text-xs text-slate-500">Secure card payment. Sales tax, if any, is confirmed by our team before delivery is scheduled.</p>
      {error && <p className="text-xs text-red-700">{error}</p>}
    </div>
  );
}
