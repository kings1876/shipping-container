/** Steelridge brand mark (a container with corrugated ribs) plus the wordmark. Matches src/app/icon.svg. */
export function LogoMark({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="12" fill="#0f172a" />
      <rect x="9" y="20" width="46" height="26" rx="2" fill="#c2410c" />
      <path d="M17 24v18M24 24v18M31 24v18M38 24v18M45 24v18" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="9" y="46" width="46" height="4" rx="1" fill="#f8fafc" />
    </svg>
  );
}

export function Logo({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const name = tone === 'dark' ? 'text-white' : 'text-slate-900';
  const sub = tone === 'dark' ? 'text-orange-400' : 'text-orange-700';
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className={`text-lg font-bold tracking-tight ${name}`}>Steelridge</span>
        <span className={`mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.28em] ${sub}`}>Containers</span>
      </span>
    </span>
  );
}
