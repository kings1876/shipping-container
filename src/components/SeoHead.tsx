import { BreadcrumbItem, FaqItem } from '../types/seo';
import { SITE_NAME, SITE_URL, clampDescription } from '../lib/site';

interface ProductOfferSchemaInput {
  name: string;
  description: string;
  lowPrice: number;
  highPrice?: number;
  image?: string;
  images?: string[];
  sku?: string;
  condition?: string;
}

interface SeoHeadProps {
  // title is applied through the route's generateMetadata; kept for call-site compatibility.
  title?: string;
  description: string;
  path: string;
  breadcrumbs: BreadcrumbItem[];
  productSchema?: ProductOfferSchemaInput;
  articleHeadline?: string;
  /** Extra Article fields for blog guides: dates, image and length. */
  article?: { image: string; datePublished: string; dateModified: string; wordCount: number };
  faqs?: FaqItem[];
  /** For category/hub pages: a listing of products, not a single Product (Google only wants Product markup on a product's own page). */
  collection?: { name: string; description: string; products: { name: string; path: string }[] };
  /** Extra Organization fields, used on the home page. */
  organization?: {
    description: string;
    knowsAbout: string[];
    catalog: { name: string; path: string; numberOfItems: number };
  };
}

/** Renders the JSON-LD graph. Title, description and canonical come from generateMetadata. */
export function SeoHead({
  description,
  path,
  breadcrumbs,
  productSchema,
  articleHeadline,
  article,
  faqs,
  collection,
  organization,
}: SeoHeadProps) {
  const origin = SITE_URL;
  const canonicalUrl = `${origin}${path}`;
  const safeDesc = clampDescription(description);

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Organization',
      name: SITE_NAME,
      url: origin,
      logo: `${origin}/logo.png`,
      telephone: '+1-240-943-0823',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '1734 Elmview Drive',
        addressLocality: 'Houston',
        addressRegion: 'TX',
        postalCode: '77080',
        addressCountry: 'US',
      },
      areaServed: 'US',
      openingHoursSpecification: [
        { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '07:00', closes: '18:00' },
        { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '08:00', closes: '13:00' },
      ],
      ...(organization
        ? {
            description: organization.description,
            knowsAbout: organization.knowsAbout,
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: organization.catalog.name,
              url: `${origin}${organization.catalog.path}`,
              numberOfItems: organization.catalog.numberOfItems,
            },
          }
        : {}),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.label,
        item: `${origin}${crumb.path}`,
      })),
    },
  ];

  if (productSchema) {
    graph.push({
      '@type': 'Product',
      name: productSchema.name,
      description: productSchema.description,
      brand: { '@type': 'Brand', name: SITE_NAME },
      sku: productSchema.sku,
      image: productSchema.images?.length
        ? productSchema.images.map((src) => `${origin}${src}`)
        : productSchema.image
          ? `${origin}${productSchema.image}`
          : undefined,
      offers: {
        '@type': productSchema.highPrice ? 'AggregateOffer' : 'Offer',
        priceCurrency: 'USD',
        lowPrice: productSchema.highPrice ? productSchema.lowPrice : undefined,
        price: productSchema.highPrice ? undefined : productSchema.lowPrice,
        highPrice: productSchema.highPrice,
        availability: 'https://schema.org/InStock',
        itemCondition: productSchema.condition,
        url: canonicalUrl,
        seller: { '@type': 'Organization', name: SITE_NAME },
      },
    });
  }

  if (collection && collection.products.length > 0) {
    graph.push({
      '@type': 'CollectionPage',
      name: collection.name,
      description: clampDescription(collection.description),
      url: canonicalUrl,
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: collection.products.length,
        itemListElement: collection.products.map((p, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: p.name,
          url: `${origin}${p.path}`,
        })),
      },
    });
  }

  if (articleHeadline) {
    graph.push({
      '@type': 'Article',
      headline: articleHeadline,
      description: safeDesc,
      author: { '@type': 'Organization', name: `${SITE_NAME} Editorial Team`, url: origin },
      publisher: { '@type': 'Organization', name: SITE_NAME, logo: { '@type': 'ImageObject', url: `${origin}/logo.png` } },
      mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
      ...(article
        ? {
            image: [`${origin}${article.image}`],
            datePublished: article.datePublished,
            dateModified: article.dateModified,
            wordCount: article.wordCount,
            inLanguage: 'en-US',
          }
        : {}),
    });
  }

  if (faqs && faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') },
      })),
    });
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(
          /</g,
          '\\u003c',
        ),
      }}
    />
  );
}
