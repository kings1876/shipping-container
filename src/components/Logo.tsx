/** Steelridge logo (supplied by the owner): public/logo.webp, with a 400px copy (logo-400.webp) for the header and footer. The artwork has a white background, so on dark surfaces it sits on a white tile. */
export function Logo({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo-400.webp"
      alt="Steelridge Container"
      width={400}
      height={121}
      fetchPriority="low"
      decoding="async"
      className="h-11 w-auto sm:h-12"
    />
  );
  if (tone === 'dark') return <span className="inline-block rounded-lg bg-white px-3 py-2">{img}</span>;
  return img;
}
