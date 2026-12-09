import { PRODUCT_PAGES } from '../../data/products';
import { BUILD_DAYS, isBuiltToOrder } from '../../lib/leadTime';
import { SITE_NAME, SITE_URL } from '../../lib/site';

export const dynamic = 'force-static';

/** Feed text must not carry prices or sales calls; the price lives in g:price. */
const clean = (t: string) =>
  t
    .replace(/\s*(?:from|starts at|starting at|starting from|for)\s+\$[\d,]+(?:\.\d{2})?/gi, '')
    .replace(/\s*\$[\d,]+(?:\.\d{2})?/g, '')
    .replace(/\s*Get a (?:delivered )?quote\.?/gi, '')
    .replace(/\s+([.,?])/g, '$1')
    .replace(/,\s*\./g, '.')
    .replace(/([.?!])\s*\./g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * Google Merchant Center product feed (RSS 2.0 with the g: namespace).
 * Lists every indexable product at the same price its page shows. Delivery prices are set in
 * Merchant Center shipping settings (state rate table), not per item here.
 */
export function GET() {
  const items = PRODUCT_PAGES.filter((p) => !p.noindex).map((p) => {
    const used = /used/i.test(p.condition);
    return `<item>
<g:id>${esc(p.slug)}</g:id>
<title>${esc(p.name.slice(0, 150))}</title>
<description>${esc(clean(p.metaDescription))}</description>
<link>${SITE_URL}${p.path}</link>
<g:image_link>${SITE_URL}${p.image}</g:image_link>${(p.gallery ?? [])
      .slice(0, 10)
      .map((g) => `\n<g:additional_image_link>${SITE_URL}${g}</g:additional_image_link>`)
      .join('')}
<g:availability>in_stock</g:availability>
<g:price>${p.priceFrom.toFixed(2)} USD</g:price>
<g:condition>${used ? 'used' : 'new'}</g:condition>${isBuiltToOrder(p) ? `
<g:min_handling_time>${BUILD_DAYS.min}</g:min_handling_time>
<g:max_handling_time>${BUILD_DAYS.max}</g:max_handling_time>` : ''}
<g:brand>${esc(SITE_NAME)}</g:brand>
<g:identifier_exists>no</g:identifier_exists>
<g:product_type>${esc(p.categoryPath.replace(/\//g, ' ').trim())}</g:product_type>
</item>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss xmlns:g="http://base.google.com/ns/1.0" version="2.0"><channel>
<title>${esc(SITE_NAME)}</title>
<link>${SITE_URL}</link>
<description>${esc(SITE_NAME)} product feed</description>
${items.join('\n')}
</channel></rss>`;
  return new Response(xml, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
}
