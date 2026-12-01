'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AppLink } from './AppLink';
import { SafeImage } from './SafeImage';

export type FilterTab = 'all' | 'core' | 'modified' | 'homes';

export interface FeaturedCard {
  path: string;
  navLabel: string;
  kicker: string;
  summary: string;
  priceFrom: number | null;
  image: string;
  imageAlt: string;
  tabs: FilterTab[];
}

const TABS: { id: FilterTab; label: string }[] = [
  { id: 'all', label: 'Featured' },
  { id: 'core', label: 'Storage Units' },
  { id: 'homes', label: 'Container Homes' },
  { id: 'modified', label: 'Modified & Barns' },
];

/** The home page's category tabs: the only interactive part of the page, kept small so the rest renders on the server. */
export function HomeFeatured({ cards }: { cards: FeaturedCard[] }) {
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const shown = cards.filter((c) => c.tabs.includes(activeTab));

  return (
    <>
      <div className="mb-6 inline-flex items-center gap-1 p-1 bg-slate-200/75 rounded-lg overflow-x-auto max-w-full">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            aria-pressed={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === tab.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {shown.map((cat) => (
          <AppLink
            key={cat.path}
            to={cat.path}
            className="group bg-white border border-slate-200 rounded-lg overflow-hidden hover:border-slate-300 hover:-translate-y-0.5 transition-all duration-150 flex flex-col"
          >
            <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
              <SafeImage
                src={cat.image}
                alt={cat.imageAlt}
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                fallbackTitle={cat.navLabel}
              />
            </div>
            <div className="p-6 flex flex-col flex-1 justify-between">
              <div>
                <p className="text-xs text-slate-500 mb-1.5">{cat.kicker}</p>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-orange-700 transition-colors">{cat.navLabel}</h3>
                <p className="mt-2 text-sm text-slate-600 line-clamp-2 leading-relaxed">{cat.summary}</p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-sm">
                <span className="font-mono font-semibold tabular-nums text-slate-900">
                  {cat.priceFrom ? `from $${cat.priceFrom.toLocaleString()}` : 'Architecture Guide Hub'}
                </span>
                <span className="text-xs font-semibold text-orange-700 inline-flex items-center gap-1">
                  View Specs <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </div>
          </AppLink>
        ))}
      </div>
    </>
  );
}
