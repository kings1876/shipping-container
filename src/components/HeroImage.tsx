import { imageSrcSet } from '../lib/imageSet';

const BLANK = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

/**
 * Desktop-only hero photo. Phones show the headline and buttons first and never download this image,
 * so the largest paint on mobile is text (fast) instead of a photo. Wrap it in a `hidden lg:block` container.
 */
export function HeroImage({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <picture>
      <source media="(min-width: 1024px)" srcSet={imageSrcSet(src, 1376) ?? src} sizes="640px" />
      <img src={BLANK} alt={alt} fetchPriority="high" decoding="async" className={className} />
    </picture>
  );
}
