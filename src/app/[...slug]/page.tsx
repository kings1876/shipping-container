import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { notFound } from 'next/navigation';
import { allPaths, resolvePage, slugToPath } from '../../lib/routes';
import { SITE_IMAGES } from '../../data/images';
import { clampDescription, clampTitle } from '../../lib/site';
import { CategoryView } from '../../views/CategoryView';
import { GuidesHubView } from '../../views/GuidesHubView';
import { LocationView } from '../../views/LocationView';
import { ProductsIndexView } from '../../views/ProductsIndexView';

// These views embed client components (forms, gallery). Loading them lazily keeps each form's script off the pages that don't render it.
const GuideView = dynamic(() => import('../../views/GuideView').then((m) => m.GuideView));
const ProductView = dynamic(() => import('../../views/ProductView').then((m) => m.ProductView));
const TrustView = dynamic(() => import('../../views/TrustView').then((m) => m.TrustView));

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string[] }> };

export function generateStaticParams() {
  return allPaths().map((p) => ({ slug: p.split('/').filter(Boolean) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const path = slugToPath(slug);
  const page = resolvePage(path);
  if (!page) return {};
  const title = clampTitle(page.data.title);
  const description = clampDescription(page.data.metaDescription);
  // Next replaces (does not merge) the layout's openGraph/twitter objects, so the card type is set again here.
  const image =
    page.kind === 'category' || page.kind === 'product'
      ? page.data.image
      : page.kind === 'location'
        ? SITE_IMAGES.deliveryTiltBed
        : page.kind === 'guide'
          ? page.data.heroImage.src
          : SITE_IMAGES.heroYard;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    ...((page.kind === 'product' && page.data.noindex) || page.kind === 'guides-hub'
      ? { robots: { index: false, follow: true } }
      : {}),
    openGraph: { title, description, url: path, images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const page = resolvePage(slugToPath(slug));
  if (!page) notFound();

  switch (page.kind) {
    case 'category':
      return <CategoryView category={page.data} />;
    case 'location':
      return <LocationView location={page.data} />;
    case 'guide':
      return <GuideView guide={page.data} />;
    case 'trust':
      return <TrustView page={page.data} />;
    case 'product':
      return <ProductView product={page.data} />;
    case 'products-index':
      return <ProductsIndexView />;
    case 'guides-hub':
      return <GuidesHubView />;
  }
}
