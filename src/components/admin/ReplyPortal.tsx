'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import type { StoredLead } from '../../lib/leadStore';

const KEY = 'sr-admin-passcode';
type Filter = 'all' | 'new' | 'replied' | 'quote' | 'contact';

const readPass = () => {
  try {
    return localStorage.getItem(KEY) || '';
  } catch {
    return '';
  }
};
const writePass = (v: string) => {
  try {
    if (v) localStorage.setItem(KEY, v);
    else localStorage.removeItem(KEY);
  } catch {
    /* private mode: passcode just isn't remembered */
  }
};

function replyTemplate(l: StoredLead) {
  const first = l.name.split(' ')[0] || 'there';
  const unit = l.fields.find(([k]) => k === 'Unit')?.[1];
  const zip = l.fields.find(([k]) => k === 'Delivery ZIP')?.[1];
  const subject = l.kind === 'quote' ? `Your quote${unit ? ` for ${unit}` : ''} (${l.id})` : l.kind === 'order' ? `Your Steelridge Containers order (${l.id})` : `Re: your message to Steelridge Containers (${l.id})`;
  const body =
    l.kind === 'quote'
      ? `Hi ${first},\n\nThanks for your quote request${unit ? ` for the ${unit}` : ''}${zip ? ` delivered to ZIP ${zip}` : ''}.\n\nUnit price: $\nDelivery: $\nTotal: $\nAvailability: \n\nReply to this email or call us to go ahead and we will confirm the delivery date.\n\nBest regards,\nSteelridge Containers Sales`
      : l.kind === 'order'
        ? `Hi ${first},\n\nThank you for your order ${l.id}.\n\nOrder total (before tax): $\nSales tax for your delivery ZIP: $\nAmount due: $\n\nPlease pay the amount due using ONE of these methods:\n\nBank wire / ACH:\n  Bank: \n  Account name: \n  Account number: \n  Routing number: \n\nZelle: \n\nCrypto (network and wallet address): \n\nUse ${l.id} as the payment reference and reply once you have paid. We confirm your order when payment is received and then schedule delivery.\n\nBest regards,\nSteelridge Containers Sales`
        : `Hi ${first},\n\nThanks for getting in touch.\n\n\n\nBest regards,\nSteelridge Containers Sales`;
  return { subject, body };
}

export function ReplyPortal() {
  const [pass, setPass] = useState('');
  const [input, setInput] = useState('');
  const [authed, setAuthed] = useState(false);
  const [checking, setChecking] = useState(true);
  const [error, setError] = useState('');
  const [configured, setConfigured] = useState(true);
  const [leads, setLeads] = useState<StoredLead[]>([]);
  const [filter, setFilter] = useState<Filter>('all');
  const [selected, setSelected] = useState<string | null>(null);
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');

  const load = useCallback(async (p: string) => {
    const res = await fetch('/api/admin/leads/', { headers: { 'x-admin-passcode': p }, cache: 'no-store' });
    if (res.status === 503) throw new Error('The portal passcode is not set yet. Add ADMIN_PASSCODE in Vercel and redeploy.');
    if (res.status === 401) throw new Error('Wrong passcode.');
    if (!res.ok) throw new Error('Could not load leads.');
    const json = await res.json();
    setConfigured(json.configured);
    setLeads(json.leads);
  }, []);

  useEffect(() => {
    const saved = readPass();
    if (!saved) {
      setChecking(false);
      return;
    }
    load(saved)
      .then(() => {
        setPass(saved);
        setAuthed(true);
      })
      .catch(() => writePass(''))
      .finally(() => setChecking(false));
  }, [load]);

  const unlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await load(input);
      writePass(input);
      setPass(input);
      setAuthed(true);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const signOut = () => {
    writePass('');
    setAuthed(false);
    setPass('');
    setInput('');
    setLeads([]);
  };

  const visible = useMemo(
    () =>
      leads.filter((l) => {
        if (filter === 'all') return true;
        if (filter === 'new' || filter === 'replied') return l.status === filter;
        return l.kind === filter;
      }),
    [leads, filter],
  );
  const lead = leads.find((l) => l.id === selected) || null;
  const newCount = leads.filter((l) => l.status === 'new').length;

  const open = (l: StoredLead) => {
    setSelected(l.id);
    const t = replyTemplate(l);
    setSubject(t.subject);
    setBody(t.body);
    setNote('');
  };

  const send = async () => {
    if (!lead) return;
    setBusy(true);
    setNote('');
    try {
      const res = await fetch('/api/admin/reply/', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-admin-passcode': pass },
        body: JSON.stringify({ id: lead.id, subject, body }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error === 'mail-not-configured' ? 'Email is not set up yet (SMTP variables missing in Vercel).' : `Could not send (${json.error}).`);
      setNote(`Sent to ${lead.email}. A copy went to sales@steelridgecontainer.org.`);
      await load(pass);
    } catch (err) {
      setNote((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    if (!lead || !window.confirm(`Delete ${lead.id} permanently?`)) return;
    await fetch(`/api/admin/leads/?id=${encodeURIComponent(lead.id)}`, { method: 'DELETE', headers: { 'x-admin-passcode': pass } });
    setSelected(null);
    await load(pass);
  };

  if (checking) return <div className="mx-auto max-w-md p-10 text-slate-600">Loading…</div>;

  if (!authed) {
    return (
      <div className="mx-auto max-w-sm px-4 py-16">
        <h1 className="text-2xl font-bold text-slate-900">Reply portal</h1>
        <p className="mt-2 text-sm text-slate-600">Enter the passcode to see quote requests and reply to customers.</p>
        <form onSubmit={unlock} className="mt-6 space-y-3">
          <label className="block text-sm font-medium text-slate-800" htmlFor="pc">Passcode</label>
          <input id="pc" type="password" autoComplete="current-password" value={input} onChange={(e) => setInput(e.target.value)} className="w-full rounded-md border border-slate-300 px-3 py-2" />
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          <button type="submit" className="w-full rounded-md bg-orange-700 px-4 py-2 font-semibold text-white hover:bg-orange-800">Unlock</button>
        </form>
      </div>
    );
  }

  const filters: [Filter, string][] = [['all', 'All'], ['new', 'New'], ['replied', 'Replied'], ['quote', 'Quotes'], ['contact', 'Messages']];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Reply portal</h1>
          <p className="text-sm text-slate-600">{leads.length} leads · {newCount} awaiting a reply · replies go out from sales@steelridgecontainer.org</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => load(pass)} className="rounded-md border border-slate-300 px-3 py-1.5 text-sm hover:bg-white">Refresh</button>
          <button onClick={signOut} className="rounded-md border border-slate-300 px-3 py-1.5 text-sm hover:bg-white">Sign out</button>
        </div>
      </div>

      {!configured && (
        <p role="status" className="mt-4 rounded-md bg-amber-50 p-3 text-sm text-amber-900">
          No database is connected, so leads are emailed but not listed here. Add an Upstash Redis store in Vercel (Storage tab) and redeploy.
        </p>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        {filters.map(([f, label]) => (
          <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f} className={`rounded-full px-3 py-1 text-sm ${filter === f ? 'bg-slate-900 text-white' : 'bg-white text-slate-700 ring-1 ring-slate-300'}`}>
            {label}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <ul className="divide-y divide-slate-200 overflow-hidden rounded-lg bg-white ring-1 ring-slate-200">
          {visible.length === 0 && <li className="p-6 text-sm text-slate-500">Nothing here yet.</li>}
          {visible.map((l) => (
            <li key={l.id}>
              <button onClick={() => open(l)} className={`w-full p-4 text-left hover:bg-slate-50 ${selected === l.id ? 'bg-orange-50' : ''}`}>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-slate-900">{l.name || l.email}</span>
                  <span className={`rounded px-2 py-0.5 text-xs font-medium ${l.status === 'new' ? 'bg-orange-100 text-orange-900' : 'bg-green-100 text-green-900'}`}>{l.status === 'new' ? 'New' : 'Replied'}</span>
                </div>
                <div className="mt-1 text-xs text-slate-500">{l.kind === 'quote' ? 'Quote' : l.kind === 'order' ? 'Paid order' : 'Message'} · {l.id} · {new Date(l.createdAt).toLocaleString()}</div>
                <div className="mt-1 truncate text-sm text-slate-600">{l.fields.find(([k]) => k === 'Unit' || k === 'Message')?.[1]}</div>
              </button>
            </li>
          ))}
        </ul>

        <section aria-live="polite" className="rounded-lg bg-white p-5 ring-1 ring-slate-200">
          {!lead ? (
            <p className="text-sm text-slate-500">Pick a lead to read it and reply.</p>
          ) : (
            <>
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-lg font-bold text-slate-900">{lead.name || lead.email} <span className="font-normal text-slate-500">· {lead.id}</span></h2>
                <button onClick={remove} className="text-sm text-red-700 hover:underline">Delete</button>
              </div>
              <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                {lead.fields.map(([k, v]) => (
                  <div key={k} className="contents">
                    <dt className="font-medium text-slate-500">{k}</dt>
                    <dd className="whitespace-pre-wrap break-words text-slate-900">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-3 flex flex-wrap gap-3 text-sm">
                <a className="text-orange-800 underline" href={`mailto:${lead.email}`}>Email</a>
                {lead.phone && <a className="text-orange-800 underline" href={`tel:${lead.phone}`}>Call {lead.phone}</a>}
              </div>

              {lead.replies.length > 0 && (
                <div className="mt-4 rounded-md bg-slate-50 p-3 text-sm">
                  <p className="font-medium text-slate-700">Sent replies</p>
                  {lead.replies.map((r) => (
                    <details key={r.sentAt} className="mt-1">
                      <summary className="cursor-pointer text-slate-600">{new Date(r.sentAt).toLocaleString()} · {r.subject}</summary>
                      <p className="mt-1 whitespace-pre-wrap text-slate-800">{r.body}</p>
                    </details>
                  ))}
                </div>
              )}

              <div className="mt-5 space-y-3 border-t border-slate-200 pt-4">
                <label className="block text-sm font-medium text-slate-800" htmlFor="subj">Subject</label>
                <input id="subj" value={subject} onChange={(e) => setSubject(e.target.value)} className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
                <label className="block text-sm font-medium text-slate-800" htmlFor="msg">Reply</label>
                <textarea id="msg" rows={12} value={body} onChange={(e) => setBody(e.target.value)} className="w-full rounded-md border border-slate-300 px-3 py-2 font-mono text-sm" />
                <div className="flex items-center gap-3">
                  <button onClick={send} disabled={busy} className="rounded-md bg-orange-700 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-800 disabled:opacity-50">
                    {busy ? 'Sending…' : 'Send reply'}
                  </button>
                  {note && <span role="status" className="text-sm text-slate-700">{note}</span>}
                </div>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
