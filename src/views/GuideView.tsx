import { ArrowRight, Check, Clock } from 'lucide-react';
import { Fragment, type ReactNode } from 'react';
import { preload } from 'react-dom';
import { AppLink } from '../components/AppLink';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { LazyGuideLeadForm } from '../components/LazyGuideLeadForm';
import { ProductCard } from '../components/ProductCard';
import { SeoHead } from '../components/SeoHead';
import { CATEGORY_BY_PATH } from '../data/categories';
import { GUIDE_PAGES } from '../data/guides';
import { PRODUCT_BY_SLUG } from '../data/products';
import { guideReadMinutes, guideWordCount } from '../lib/guideStats';
import { GuideComparisonTable, GuideImage, GuidePageData } from '../types/seo';
import { imageSrcSet } from '../lib/imageSet';

interface GuideViewProps {
  guide: GuidePageData;
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

/** Inline markup used in guide copy: [anchor text](/internal-path/) becomes a link, **text** becomes bold. */
function renderInline(text: string): ReactNode {
  const parts = text.split(/(\[[^\]]+\]\(\/[^)\s]*\)|\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    const link = /^\[([^\]]+)\]\((\/[^)\s]*)\)$/.exec(part);
    if (link) {
      return (
        <AppLink key={i} to={link[2]} className="font-medium text-orange-700 underline underline-offset-2 hover:text-orange-800">
          {link[1]}
        </AppLink>
      );
    }
    const bold = /^\*\*([^*]+)\*\*$/.exec(part);
    if (bold) return <strong key={i} className="font-semibold text-slate-900">{bold[1]}</strong>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}

const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\*\*/g, '');

const FIGURE_SIZES = '(min-width: 1024px) 760px, calc(100vw - 5rem)';

function Figure({ image, priority = false }: { image: GuideImage; priority?: boolean }) {
  if (priority) {
    preload(image.src, {
      as: 'image',
      imageSrcSet: imageSrcSet(image.src, 1600),
      imageSizes: FIGURE_SIZES,
      fetchPriority: 'high',
    });
  }
  return (
    <figure className="space-y-2">
      <img
        src={image.src}
        srcSet={imageSrcSet(image.src, 1600)}
        sizes={FIGURE_SIZES}
        alt={image.alt}
        width={1600}
        height={900}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        className="w-full h-auto rounded-lg border border-slate-200 bg-slate-100"
      />
      {(image.caption || image.credit) && (
        <figcaption className="text-xs text-slate-500">
          {image.caption}
          {image.credit && <span className="text-slate-400">{image.caption ? ' · ' : ''}Photo: {image.credit}</span>}
        </figcaption>
      )}
    </figure>
  );
}

function DataTable({ table }: { table: GuideComparisonTable }) {
  return (
    <div className="border border-slate-200 rounded-lg overflow-hidden">
      <div className="px-5 py-3 bg-slate-50 border-b border-slate-200">
        <h3 className="text-sm font-bold text-slate-900">{table.caption}</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
              {table.headers.map((h) => (
                <th key={h} scope="col" className="py-3 px-4 whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {table.rows.map((row, idx) => (
              <tr key={idx} className="hover:bg-slate-50/70">
                {row.map((cell, cIdx) => (
                  <td key={cIdx} className={`py-3 px-4 ${cIdx === 0 ? 'font-semibold text-slate-900' : 'text-slate-700'}`}>
                    {renderInline(cell)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function GuideView({ guide }: GuideViewProps) {
  const breadcrumbs = [
    { label: 'Home', path: '/' },
    { label: 'Guides', path: '/guides/' },
    { label: guide.navLabel, path: guide.path },
  ];

  const relatedCategories = guide.relatedCategories.map((p) => CATEGORY_BY_PATH[p]).filter(Boolean);
  const relatedGuides = guide.relatedGuides
    .map((p) => GUIDE_PAGES.find((g) => g.path === p))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));
  const products = guide.featuredProducts.map((s) => PRODUCT_BY_SLUG[s]).filter(Boolean);

  const words = guideWordCount(guide);
  const minutes = guideReadMinutes(guide);
  const toc = [
    ...guide.sections.map((s) => ({ id: slugify(s.heading), label: s.heading })),
    ...(products.length ? [{ id: 'order-these-containers', label: 'Order these containers' }] : []),
    ...(guide.faqs.length ? [{ id: 'faq', label: 'Frequently asked questions' }] : []),
  ];

  return (
    <>
      <SeoHead
        title={guide.title}
        description={guide.metaDescription}
        path={guide.path}
        breadcrumbs={breadcrumbs}
        articleHeadline={guide.h1}
        article={{
          image: guide.heroImage.src,
          datePublished: guide.publishedDate,
          dateModified: guide.updatedDate,
          wordCount: words,
        }}
        faqs={guide.faqs}
      />

      <article className="bg-slate-50 py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-8">
              <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-10">
                <Breadcrumbs items={breadcrumbs} />
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 mb-3">
                  <span>By {`Steelridge Containers`} Editorial Team</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    Published <time dateTime={guide.publishedDate}>{formatDate(guide.publishedDate)}</time>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    Updated <time dateTime={guide.updatedDate}>{formatDate(guide.updatedDate)}</time>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {minutes} min read
                  </span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight">{guide.h1}</h1>
                <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">{renderInline(guide.summary)}</p>

                <div className="mt-6">
                  <Figure image={guide.heroImage} priority />
                </div>

                <div className="mt-8 rounded-lg bg-orange-50 border border-orange-200 p-5 sm:p-6">
                  <h2 className="text-sm font-bold text-orange-900 uppercase tracking-wide">Key takeaways</h2>
                  <ul className="mt-3 space-y-2 text-sm text-slate-800">
                    {guide.keyTakeaways.map((t) => (
                      <li key={t} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-orange-700 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{renderInline(t)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <nav aria-label="Table of contents" className="mt-6 rounded-lg border border-slate-200 p-5">
                  <h2 className="text-sm font-bold text-slate-900">In this guide</h2>
                  <ol className="mt-3 space-y-1.5 text-sm list-decimal list-inside text-slate-600">
                    {toc.map((t) => (
                      <li key={t.id}>
                        <a href={`#${t.id}`} className="hover:text-orange-700 underline-offset-2 hover:underline">
                          {t.label}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>

                <div className="mt-10 space-y-12">
                  {guide.sections.map((section) => (
                    <Fragment key={section.heading}>
                      <section id={slugify(section.heading)} className="space-y-4 scroll-mt-24">
                        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">{section.heading}</h2>
                        {section.paragraphs.map((p, idx) => (
                          <p key={idx} className="text-base text-slate-700 leading-relaxed">
                            {renderInline(p)}
                          </p>
                        ))}
                        {section.bulletPoints && (
                          <ul className="space-y-2 pt-1 text-base text-slate-700">
                            {section.bulletPoints.map((bp) => (
                              <li key={bp} className="flex items-start gap-2.5">
                                <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-orange-700 shrink-0" aria-hidden="true" />
                                <span>{renderInline(bp)}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                        {section.image && <Figure image={section.image} />}
                        {section.table && <DataTable table={section.table} />}
                      </section>

                      {section.quoteAfter && (
                        <aside className="rounded-lg border-2 border-orange-700 bg-orange-50 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div>
                            <p className="font-bold text-slate-900">Want a real price for your ZIP code?</p>
                            <p className="text-sm text-slate-700 mt-1">
                              Tell us what you need and we will send a free, no-obligation delivered quote.
                            </p>
                          </div>
                          <AppLink
                            to="/get-a-quote/"
                            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-orange-700 hover:bg-orange-800 rounded-md whitespace-nowrap shrink-0"
                          >
                            <span>Get a free quote</span>
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </AppLink>
                        </aside>
                      )}
                    </Fragment>
                  ))}

                  {products.length > 0 && (
                    <section id="order-these-containers" className="space-y-4 scroll-mt-24">
                      <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Order these containers</h2>
                      <p className="text-base text-slate-700 leading-relaxed">
                        These are the units readers of this guide ask about most. Prices are starting prices at the depot;
                        delivery is quoted separately for your ZIP code. Open any product to see photos, specifications
                        and to request a quote.
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose">
                        {products.map((p) => (
                          <ProductCard key={p.slug} product={p} />
                        ))}
                      </div>
                    </section>
                  )}

                  {guide.faqs.length > 0 && (
                    <section id="faq" className="space-y-5 scroll-mt-24">
                      <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Frequently asked questions</h2>
                      {guide.faqs.map((f) => (
                        <div key={f.question} className="space-y-2">
                          <h3 className="text-lg font-semibold text-slate-900">{f.question}</h3>
                          <p className="text-base text-slate-700 leading-relaxed">{renderInline(f.answer)}</p>
                        </div>
                      ))}
                    </section>
                  )}
                </div>
              </div>

              <div className="bg-slate-900 text-white rounded-lg p-6 sm:p-8">
                <h2 className="text-xl font-bold">Get your free delivered quote</h2>
                <p className="text-sm text-slate-300 mt-1 mb-5">
                  Tell us what you need and where it is going. A sales specialist replies with the full delivered price.
                </p>
                <LazyGuideLeadForm source={guide.slug} defaultUnit={guide.leadModel} variant="wide" idPrefix="gd-end" />
              </div>

              {relatedGuides.length > 0 && (
                <section aria-labelledby="more-guides" className="space-y-4">
                  <h2 id="more-guides" className="text-xl font-bold text-slate-900">
                    Keep reading
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {relatedGuides.map((g) => (
                      <AppLink
                        key={g.path}
                        to={g.path}
                        className="group bg-white border border-slate-200 rounded-lg overflow-hidden hover:border-orange-700 transition-colors"
                      >
                        <img
                          src={g.heroImage.src}
                          srcSet={imageSrcSet(g.heroImage.src, 1600)}
                          sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                          alt={g.heroImage.alt}
                          width={1600}
                          height={900}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-auto aspect-video object-cover bg-slate-100"
                        />
                        <div className="p-4">
                          <h3 className="text-sm font-semibold text-slate-900 group-hover:text-orange-700">{g.h1}</h3>
                          <p className="text-xs text-slate-600 mt-1 line-clamp-2">{plain(g.summary)}</p>
                        </div>
                      </AppLink>
                    ))}
                  </div>
                </section>
              )}
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="lg:sticky lg:top-24 space-y-6">
                <div className="bg-white border-2 border-orange-700 rounded-lg p-6">
                  <h2 className="text-base font-bold text-slate-900">Get a free delivered quote</h2>
                  <p className="text-xs text-slate-600 mt-1 mb-4">Reply from a sales specialist, no obligation.</p>
                  <LazyGuideLeadForm source={guide.slug} defaultUnit={guide.leadModel} idPrefix="gd-side" />
                </div>

                <div className="bg-white border border-slate-200 rounded-lg p-6">
                  <h2 className="text-sm font-bold text-slate-900 mb-3">Shop related categories</h2>
                  <div className="space-y-2.5">
                    {relatedCategories.map((cat) => (
                      <AppLink
                        key={cat.path}
                        to={cat.path}
                        className="flex items-center justify-between py-2 border-b border-slate-100 last:border-b-0 text-sm text-slate-700 hover:text-orange-700"
                      >
                        <span className="font-medium">{cat.navLabel}</span>
                        <span className="font-mono text-xs tabular-nums text-slate-500">
                          {cat.priceFrom ? `from $${cat.priceFrom.toLocaleString()}` : 'View'}
                        </span>
                      </AppLink>
                    ))}
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-lg p-6">
                  <h2 className="text-sm font-bold text-slate-900 mb-3">All {GUIDE_PAGES.length} container guides</h2>
                  <ul className="space-y-1.5 text-xs">
                    {GUIDE_PAGES.map((g) => (
                      <li key={g.slug}>
                        <AppLink
                          to={g.path}
                          className={`block py-1.5 px-2.5 rounded transition-colors ${
                            g.slug === guide.slug
                              ? 'bg-slate-900 text-white font-semibold'
                              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                          }`}
                        >
                          {g.navLabel}
                        </AppLink>
                      </li>
                    ))}
                  </ul>
                  <AppLink to="/guides/" className="mt-3 inline-block text-xs font-semibold text-orange-700 hover:text-orange-800">
                    Browse the guides hub →
                  </AppLink>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>
    </>
  );
}
