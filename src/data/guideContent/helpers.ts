import { GuideImage } from '../../types/seo';
import { CATEGORY_BY_PATH } from '../categories';
import { PRODUCT_BY_SLUG } from '../products';
import { GUIDE_PHOTO_CREDITS } from './credits';

/** Live starting price of a product, e.g. "$1,595". Throws at build time if the slug does not exist. */
export function price(slug: string): string {
  const p = PRODUCT_BY_SLUG[slug];
  if (!p) throw new Error(`guide price(): unknown product slug "${slug}"`);
  return `$${p.priceFrom.toLocaleString('en-US')}`;
}

/** Live "from" price of a category page, e.g. "$1,261". */
export function catFrom(path: string): string {
  const c = CATEGORY_BY_PATH[path];
  if (!c || c.priceFrom === null) throw new Error(`guide catFrom(): no price for "${path}"`);
  return `$${c.priceFrom.toLocaleString('en-US')}`;
}

/** Guide image under /images/guides/. Stock photos get their photographer credit automatically. */
export function img(slug: string, role: 'hero' | '1' | '2', alt: string, caption?: string): GuideImage {
  const credit = GUIDE_PHOTO_CREDITS[`${slug}-${role}`];
  return { src: `/images/guides/${slug}-${role}.webp`, alt, caption, credit };
}

export const PUBLISHED = '2026-11-26';
export const UPDATED = '2026-12-01';
