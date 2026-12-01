import Image from 'next/image';

/** Steelridge logo (supplied by the owner): public/logo.webp. The artwork has a white background, so on dark surfaces it sits on a white tile. */
export function Logo({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const img = (
    <Image
      src="/logo.webp"
      alt="Steelridge Container"
      width={640}
      height={193}
      loading="eager"
      sizes="(min-width: 640px) 200px, 160px"
      className="h-11 w-auto sm:h-12"
    />
  );
  if (tone === 'dark') return <span className="inline-block rounded-lg bg-white px-3 py-2">{img}</span>;
  return img;
}
