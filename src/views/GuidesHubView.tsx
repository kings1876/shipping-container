import { AppLink } from '../components/AppLink';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';
import { GUIDE_PAGES } from '../data/guides';
import { imageSrcSet } from '../lib/imageSet';
import { GUIDES_HUB_SEO } from '../lib/routes';

const GROUPS: { id: 'sizing-pricing' | 'buying-delivery' | 'container-homes'; title: string; blurb: string }[] = [
  { id: 'sizing-pricing', title: 'Sizes and prices', blurb: 'Dimensions, weights and what containers actually cost.' },
  { id: 'buying-delivery', title: 'Buying and delivery', blurb: 'Grades, inspection, delivery, site prep and permits.' },
  { id: 'container-homes', title: 'Container homes', blurb: 'Costs, plans, foundations, building steps and design ideas.' },
];

export function GuidesHubView() {
  const breadcrumbs = [
    { label: 'Home', path: '/' },
    { label: 'Guides', path: GUIDES_HUB_SEO.path },
  ];

  return (
    <>
      <SeoHead
        title={GUIDES_HUB_SEO.title}
        description={GUIDES_HUB_SEO.metaDescription}
        path={GUIDES_HUB_SEO.path}
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <Breadcrumbs items={breadcrumbs} />
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">Shipping Container Guides</h1>
          <p className="mt-4 max-w-3xl text-base sm:text-lg text-slate-600 leading-relaxed">
            Plain-English guides from the Steelridge team on container sizes, real prices, grades, delivery, permits and
            building a container home. Every guide ends with a free delivered quote.
          </p>
        </div>
      </section>

      <div className="bg-slate-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {GROUPS.map((group, groupIndex) => {
            const guides = GUIDE_PAGES.filter((g) => g.category === group.id);
            return (
              <section key={group.id} aria-labelledby={`g-${group.id}`} className="space-y-5">
                <div>
                  <h2 id={`g-${group.id}`} className="text-2xl font-bold text-slate-900">
                    {group.title}
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">{group.blurb}</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {guides.map((g, i) => {
                    const first = groupIndex === 0 && i === 0;
                    return (
                    <AppLink
                      key={g.path}
                      to={g.path}
                      className="group bg-white border border-slate-200 rounded-lg overflow-hidden hover:border-orange-700 transition-colors flex flex-row sm:flex-col"
                    >
                      <img
                        src={g.heroImage.src}
                        srcSet={imageSrcSet(g.heroImage.src, 1600)}
                        sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 128px"
                        alt={g.heroImage.alt}
                        width={1600}
                        height={900}
                        loading={first ? 'eager' : 'lazy'}
                        fetchPriority={first ? 'high' : undefined}
                        decoding="async"
                        className="w-32 shrink-0 self-start sm:self-auto sm:w-full h-auto aspect-video object-cover bg-slate-100"
                      />
                      <div className="p-4 sm:p-5 flex flex-col gap-2 flex-1 min-w-0">
                        <h3 className="text-base font-semibold text-slate-900 group-hover:text-orange-700">{g.h1}</h3>
                        <p className="text-sm text-slate-600 leading-relaxed flex-1">{g.summary.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')}</p>
                        <span className="text-xs font-semibold text-orange-700 pt-1">Read the guide →</span>
                      </div>
                    </AppLink>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </>
  );
}
