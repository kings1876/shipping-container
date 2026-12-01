'use client';

import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

const UNITS = [
  '10ft shipping container',
  '20ft shipping container',
  '40ft shipping container',
  '40ft high cube container',
  'Container home or cabin',
  'Office, workshop or modified build',
  'Not sure yet, need advice',
];

interface GuideLeadFormProps {
  /** Guide slug, sent with the request so you know which article produced the lead. */
  source: string;
  /** Unit preselected from the guide's topic. */
  defaultUnit: string;
  /** "sidebar" is the compact card; "wide" is the full-width end-of-article block. */
  variant?: 'sidebar' | 'wide';
  idPrefix: string;
}

export function GuideLeadForm({ source, defaultUnit, variant = 'sidebar', idPrefix }: GuideLeadFormProps) {
  const [unit, setUnit] = useState(UNITS.includes(defaultUnit) ? defaultUnit : UNITS[UNITS.length - 1]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [zip, setZip] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setError(null);
    if (!name.trim()) return setError('Please enter your name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError('Please enter a valid email address.');
    if (phone.replace(/\D/g, '').length < 10) return setError('Please enter a 10-digit US phone number.');
    if (!/^\d{5}$/.test(zip.trim())) return setError('Please enter your 5-digit delivery ZIP code.');

    setSending(true);
    try {
      const res = await fetch('/api/lead/', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          kind: 'quote',
          ref: `GD-${Math.floor(100000 + Math.random() * 900000)}`,
          name,
          email,
          phone,
          zip,
          model: unit,
          quantity: 1,
          delivery: 'To be confirmed',
          notes: `Free quote requested from the guide: ${source}`,
          website: honeypot,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setSent(true);
    } catch {
      setError('We could not send your request just now. Please try again in a moment, or use the phone number or email in the page footer.');
    } finally {
      setSending(false);
    }
  };

  const wide = variant === 'wide';
  const field = 'w-full h-11 px-3 text-sm bg-white border border-slate-300 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-700';
  const label = 'block text-xs font-semibold mb-1.5 ' + (wide ? 'text-slate-200' : 'text-slate-700');

  if (sent) {
    return (
      <div className={`flex items-start gap-3 ${wide ? 'text-white' : 'text-slate-900'}`}>
        <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <p className="font-bold">Thank you, your quote request is in.</p>
          <p className={`text-sm mt-1 ${wide ? 'text-slate-300' : 'text-slate-600'}`}>
            A sales specialist will reply by email or phone with the delivered price for ZIP {zip}.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className={wide ? 'grid grid-cols-1 sm:grid-cols-2 gap-4' : 'space-y-3'}>
      <div className={wide ? 'sm:col-span-2' : ''}>
        <label htmlFor={`${idPrefix}-unit`} className={label}>What do you need a price on?</label>
        <select id={`${idPrefix}-unit`} value={unit} onChange={(e) => setUnit(e.target.value)} className={field}>
          {UNITS.map((u) => (
            <option key={u}>{u}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={`${idPrefix}-name`} className={label}>Your name</label>
        <input id={`${idPrefix}-name`} type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={field} />
      </div>
      <div>
        <label htmlFor={`${idPrefix}-zip`} className={label}>Delivery ZIP code</label>
        <input id={`${idPrefix}-zip`} type="text" inputMode="numeric" maxLength={5} autoComplete="postal-code" value={zip} onChange={(e) => setZip(e.target.value)} className={field} />
      </div>
      <div>
        <label htmlFor={`${idPrefix}-email`} className={label}>Email</label>
        <input id={`${idPrefix}-email`} type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={field} />
      </div>
      <div>
        <label htmlFor={`${idPrefix}-phone`} className={label}>Phone</label>
        <input id={`${idPrefix}-phone`} type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={field} />
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={`${idPrefix}-website`}>Leave this field empty</label>
        <input id={`${idPrefix}-website`} type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      {error && (
        <p role="alert" className={`text-sm ${wide ? 'text-red-300 sm:col-span-2' : 'text-red-700'}`}>
          {error}
        </p>
      )}

      <div className={wide ? 'sm:col-span-2' : ''}>
        <button
          type="submit"
          disabled={sending}
          className="w-full px-5 py-3 text-sm font-semibold text-white bg-orange-700 hover:bg-orange-600 disabled:opacity-60 disabled:cursor-wait rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-orange-700"
        >
          {sending ? 'Sending…' : 'Get my free quote'}
        </button>
        <p className={`text-xs mt-2 ${wide ? 'text-slate-400' : 'text-slate-500'}`}>
          Free, no obligation. Sales only, no rentals. We use your details only to reply to this request.
        </p>
      </div>
    </form>
  );
}
