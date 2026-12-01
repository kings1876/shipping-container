import { CATEGORY_PAGES } from '../../data/categories';
import { GUIDE_PAGES } from '../../data/guides';
import { PRODUCT_PAGES } from '../../data/products';
import { SITE_NAME, SITE_URL } from '../../lib/site';

export const dynamic = 'force-static';

/** llms.txt (llmstxt.org format), built from the same data as the site so prices and counts never drift. */
export function GET() {
  const money = (n: number | null) => (n === null ? '' : ` from $${n.toLocaleString('en-US')}`);
  const link = (title: string, path: string, note?: string) => `- [${title}](${SITE_URL}${path})${note ? `: ${note}` : ''}`;

  const core = CATEGORY_PAGES.filter((c) => c.group === 'core');
  const modified = CATEGORY_PAGES.filter((c) => c.group === 'modified' && !c.isGuideHub);

  const lines = [
    `# ${SITE_NAME}`,
    '',
    `> ${SITE_NAME} is a US shipping container store. It sells new one-trip, used, and modified shipping containers and container homes outright (sales only, no rentals), with tilt-bed truck delivery across the lower 48 states.`,
    '',
    `The catalog has ${PRODUCT_PAGES.length} products. Prices shown are starting prices at the depot; delivery is quoted separately by ZIP code. Every product page has a request-a-quote form.`,
    '',
    '## Shipping containers',
    ...core.map((c) => link(c.navLabel, c.path, `${c.h1}${money(c.priceFrom)}`)),
    '',
    '## Modified containers and homes',
    ...modified.map((c) => link(c.navLabel, c.path, `${c.h1}${money(c.priceFrom)}`)),
    '',
    '## Buying guides',
    ...GUIDE_PAGES.map((g) => link(g.h1, g.path)),
    '',
    '## Buying information',
    link('All products', '/products/', `browse all ${PRODUCT_PAGES.length} containers, cabins, offices, pools and homes`),
    link('Delivery and site prep', '/delivery/', 'how tilt-bed delivery works and what clearance is needed'),
    link('Financing', '/financing/'),
    link('Get a quote', '/get-a-quote/', 'request a delivered price for your ZIP code'),
    link('Contact', '/contact/'),
    '',
    '## Optional',
    link('Sitemap', '/sitemap.xml'),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=3600' },
  });
}
