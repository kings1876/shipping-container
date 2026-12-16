import { PRODUCT_PAGES } from '../../data/products';

export const dynamic = 'force-static';

/**
 * Compact product index for the header search bar. Built once at deploy time; the browser downloads it
 * only when a visitor focuses the search box. Only indexable products are listed, so noindex items never surface.
 * Fields: s slug, n name, p price from, i image path, k search text.
 */
export function GET() {
  const items = PRODUCT_PAGES.filter((p) => !p.noindex).map((p) => ({
    s: p.slug,
    n: p.name,
    p: p.priceFrom,
    i: p.image,
    k: [p.name, p.sizeLabel, p.condition, p.primaryKeyword, p.categoryPath.replace(/\//g, ' ').replace(/-/g, ' '), ...(p.bestFor || [])]
      .join(' ')
      .toLowerCase(),
  }));
  return Response.json(items, { headers: { 'cache-control': 'public, max-age=3600, s-maxage=86400' } });
}
