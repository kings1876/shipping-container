'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X } from 'lucide-react';

interface IndexItem {
  s: string;
  n: string;
  p: number;
  i: string;
  k: string;
}

const MAX_RESULTS = 8;

/** "20 ft", "20 foot" and "20-foot" all become "20ft" so size searches match however people type them. */
const normalize = (t: string) =>
  t
    .toLowerCase()
    .replace(/(\d+)\s*[- ]?\s*(?:ft|foot|feet)\b/g, '$1ft')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

const thumb = (src: string) => src.replace(/\.webp$/, '-480.webp');

interface ProductSearchProps {
  className?: string;
  autoFocus?: boolean;
  /** Which edge of the input the results panel lines up with. */
  align?: 'left' | 'right';
  onDone?: () => void;
}

export function ProductSearch({ className = '', autoFocus = false, align = 'left', onDone }: ProductSearchProps) {
  const router = useRouter();
  const listId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [items, setItems] = useState<IndexItem[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  const load = () => {
    if (items || failed) return;
    fetch('/search-index/')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('index'))))
      .then((d: IndexItem[]) => setItems(d))
      .catch(() => setFailed(true));
  };

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  const results = useMemo(() => {
    const query = normalize(q);
    if (!query || !items) return [];
    const tokens = query.split(' ');
    return items
      .map((it) => {
        const name = normalize(it.n);
        const hay = normalize(it.k);
        if (!tokens.every((t) => hay.includes(t))) return null;
        let score = 0;
        for (const t of tokens) {
          if (name.includes(t)) score += 3;
          if (name.startsWith(t)) score += 2;
        }
        return { it, score };
      })
      .filter((r): r is { it: IndexItem; score: number } => r !== null)
      .sort((a, b) => b.score - a.score || a.it.p - b.it.p)
      .slice(0, MAX_RESULTS)
      .map((r) => r.it);
  }, [q, items]);

  const go = (it: IndexItem) => {
    setOpen(false);
    setQ('');
    onDone?.();
    router.push(`/products/${it.s}/`);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      setActive((a) => Math.min(results.length - 1, a + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(0, a - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const pick = results[active >= 0 ? active : 0];
      if (pick) go(pick);
    } else if (e.key === 'Escape') {
      setOpen(false);
      inputRef.current?.blur();
    }
  };

  const showPanel = open && q.trim().length > 0;
  const activeId = active >= 0 && results[active] ? `${listId}-opt-${active}` : undefined;

  return (
    <div ref={wrapRef} className={`relative ${className}`}>
      <div role="search">
        <label htmlFor={`${listId}-input`} className="sr-only">
          Search products
        </label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" aria-hidden="true" />
          <input
            ref={inputRef}
            id={`${listId}-input`}
            type="search"
            role="combobox"
            aria-expanded={showPanel}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={activeId}
            autoComplete="off"
            placeholder="Search products"
            value={q}
            onFocus={() => {
              load();
              setOpen(true);
            }}
            onChange={(e) => {
              setQ(e.target.value);
              setActive(-1);
              setOpen(true);
              load();
            }}
            onKeyDown={onKeyDown}
            className="w-full h-10 pl-9 pr-9 text-sm text-slate-900 placeholder:text-slate-500 bg-slate-100 border border-transparent rounded-md focus:bg-white focus:border-slate-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 [&::-webkit-search-cancel-button]:hidden"
          />
          {q && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => {
                setQ('');
                setActive(-1);
                inputRef.current?.focus();
              }}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-7 h-7 rounded text-slate-500 hover:text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {showPanel && (
        <div
          className={`absolute top-full mt-2 z-50 bg-white border border-slate-200 rounded-lg shadow-lg overflow-hidden w-[min(26rem,calc(100vw-2rem))] ${
            align === 'right' ? 'right-0' : 'left-0'
          }`}
        >
          {failed ? (
            <p className="p-4 text-sm text-slate-600">
              Search is unavailable right now.{' '}
              <a href="/products/" className="font-medium text-orange-700 hover:underline">
                Browse the catalog
              </a>
              .
            </p>
          ) : !items ? (
            <p className="p-4 text-sm text-slate-600">Loading products...</p>
          ) : results.length === 0 ? (
            <div className="p-4 text-sm text-slate-600">
              No products match &ldquo;{q}&rdquo;. Try a size such as 20ft or a type such as used.{' '}
              <a href="/get-a-quote/" className="font-medium text-orange-700 hover:underline">
                Ask us for a quote
              </a>
              .
            </div>
          ) : (
            <>
              <ul id={listId} role="listbox" aria-label="Product results" className="max-h-96 overflow-y-auto divide-y divide-slate-100">
                {results.map((it, idx) => (
                  <li
                    key={it.s}
                    id={`${listId}-opt-${idx}`}
                    role="option"
                    aria-selected={idx === active}
                    onMouseEnter={() => setActive(idx)}
                    onClick={() => go(it)}
                    className={`flex items-center gap-3 px-3 py-2.5 cursor-pointer ${idx === active ? 'bg-orange-50' : 'hover:bg-slate-50'}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={thumb(it.i)} alt="" width={48} height={48} loading="lazy" className="w-12 h-12 rounded object-cover bg-slate-100 shrink-0" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium text-slate-900 truncate">{it.n}</span>
                      <span className="block text-xs text-slate-500">From ${it.p.toLocaleString('en-US')}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <a href="/products/" className="block px-3 py-2.5 text-xs font-medium text-orange-700 bg-slate-50 hover:bg-slate-100 border-t border-slate-100">
                View the full catalog
              </a>
            </>
          )}
        </div>
      )}
    </div>
  );
}
