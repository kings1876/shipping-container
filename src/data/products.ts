import { ContainerSpecRow, ProductPageData } from '../types/seo';
import { CATALOG_PRODUCTS } from './catalogProducts';
import { SITE_IMAGES } from './images';
import { SizeKey, specRow } from './sizes';

// Product pages target a distinct keyword each (US volume >= 110, KD < 25).
// Prices are starting-price placeholders: confirm against current supplier quotes before launch.

type ConditionKey = 'new' | 'wwt' | 'cw' | 'mod';

const CONDITION: Record<ConditionKey, { label: string; grade: string; features: { label: string; detail: string }[] }> = {
  new: {
    label: 'New / One-Trip',
    grade: 'New / One-Trip',
    features: [
      { label: 'One-Trip Condition', detail: 'A single ocean voyage, so panels, paint and door seals are in near-new condition.' },
      { label: 'Clean Corten Steel Finish', detail: 'Minimal dents and no structural repairs. Suited to painting and conversion.' },
      { label: 'Full ISO 1496-1 Certification', detail: 'Stacking and lifting points are intact and meet ISO container standards.' },
    ],
  },
  wwt: {
    label: 'Used Wind & Watertight',
    grade: 'Wind & Watertight',
    features: [
      { label: 'Inspected Wind & Watertight', detail: 'Dark-room light test and door-seal check on every unit.' },
      { label: 'Best Value Grade', detail: 'Appearance varies by unit and some show cosmetic dents or surface rust; the structure is sound and the roof does not leak.' },
      { label: 'Solid Floor', detail: 'Marine-grade plywood subfloor on steel cross-members, load-checked.' },
    ],
  },
  cw: {
    label: 'Used Cargo-Worthy',
    grade: 'Cargo-Worthy',
    features: [
      { label: 'Cargo-Worthy Certified', detail: 'Passed a structural survey, so it can be shipped by sea or rail if you ever need to.' },
      { label: 'Higher Grade Than WWT', detail: 'The survey covers the frame, floor and door gear. Paint and cosmetic wear still vary by unit.' },
      { label: 'Solid Floor and Seals', detail: 'Inspected floor and gaskets keep contents dry.' },
    ],
  },
  mod: {
    label: 'Modified, Built to Order',
    grade: 'Modified, Built to Order',
    features: [
      { label: 'Fabricated in Our US Shops', detail: 'Every cutout is boxed in structural steel tubing and seam-welded.' },
      { label: 'Insulated and Finished', detail: 'Closed-cell spray foam and interior finishes, depending on the model.' },
      { label: 'Delivered Ready to Place', detail: 'Arrives on a flatbed and sets onto piers, blocks or a slab.' },
    ],
  },
};

interface ProductInput {
  slug: string;
  categoryPath: string;
  name: string; // e.g. "20ft Used Wind & Watertight Container"
  size: SizeKey;
  cond: ConditionKey;
  price: number;
  kw: string;
  vol: string;
  kd: string;
  support?: string[];
  image: string;
  gallery?: string[];
  imageAlt: string;
  summary: string;
  description: string[];
  bestFor: string[];
  related: string[];
  faq: { question: string; answer: string };
  titleOverride?: string;
  descOverride?: string;
  aboutHeading?: string;
  h1?: string;
  /** Replaces the condition's default features when they do not fit the build. */
  features?: { label: string; detail: string }[];
  /** Per-unit spec figures, e.g. tare and payload from the door panel in the product photo. */
  spec?: Partial<ContainerSpecRow>;
}

function build(p: ProductInput): ProductPageData {
  const cond = CONDITION[p.cond];
  const priceText = `$${p.price.toLocaleString('en-US')}`;
  // "{price}" in written copy is filled from p.price, so the text always matches the listed price.
  const fill = (text?: string) => text?.split('{price}').join(priceText);
  const longTitle = `${p.name} for Sale | From ${priceText}`;
  const title = fill(p.titleOverride) ?? (longTitle.length <= 60 ? longTitle : `${p.name} | From ${priceText}`);
  const metaDescription =
    fill(p.descOverride) ??
    `Buy a ${p.name} from ${priceText}. ${cond.label} steel container, delivered in the US. Sales only. Get a delivered quote.`;
  const baseSpec = specRow(p.name, cond.grade, p.size, p.price);
  // A converted unit's interior and weight are not the bare container's, so show the footprint instead.
  const modSpec: Partial<ContainerSpecRow> =
    p.cond === 'mod'
      ? {
          intDimensions: `${baseSpec.extDimensions.split(' × ').slice(0, 2).join(' × ')} footprint`,
          tareWeight: 'Varies by build',
          maxPayload: 'Varies by build',
        }
      : {};
  return {
    slug: p.slug,
    path: `/products/${p.slug}/`,
    categoryPath: p.categoryPath,
    name: p.name,
    h1: p.h1 ?? p.name,
    title,
    metaDescription,
    primaryKeyword: p.kw,
    keywordVolume: p.vol,
    keywordKd: p.kd,
    supportingKeywords: p.support ?? [],
    condition: cond.label,
    sizeLabel: p.name.split(' ')[0],
    priceFrom: p.price,
    image: p.image,
    gallery: p.gallery,
    imageAlt: p.imageAlt,
    summary: p.summary,
    aboutHeading: p.aboutHeading,
    description: p.description,
    features: p.features ?? cond.features,
    bestFor: p.bestFor,
    spec: { ...baseSpec, ...modSpec, ...p.spec },
    relatedProducts: p.related,
    faqs: [
      p.faq,
      {
        question: 'Is delivery included in the starting price?',
        answer:
          'The starting price is the depot price. Delivery is quoted separately based on your ZIP code and site access. Request a delivered quote to see the full price.',
      },
    ],
  };
}

const I = SITE_IMAGES;

const BASE_PRODUCT_PAGES: ProductPageData[] = [
  build({
    slug: '10ft-one-trip-shipping-container',
    categoryPath: '/10ft-shipping-containers-for-sale/',
    name: '10ft One-Trip Shipping Container',
    size: '10', cond: 'new', price: 2450,
    spec: { tareWeight: '2,490 lbs', maxPayload: '19,910 lbs' },
    kw: '10 foot container for sale', vol: '320', kd: '0',
    support: ['10 ft container for sale'],
    image: I.photo10Standard, imageAlt: 'New blue 10ft one-trip steel shipping container on a paved container yard',
    summary: 'A new one-trip 10 foot container for sale, sized for tight sites, small yards and urban lots.',
    titleOverride: '10 Foot Container for Sale | New One-Trip From $2,450',
    descOverride: '10 foot container for sale in new one-trip condition from $2,450. Clean paint and door seals, delivered across the US. Sales only. Get a quote.',
    aboutHeading: 'About this 10 foot container for sale',
    h1: '10 Foot Container for Sale: 10ft One-Trip Shipping Container',
    description: [
      'The 10ft one-trip container is the smallest standard ISO box we sell. It fits where a 20ft cannot go and can often be placed by a smaller truck.',
      'Because it is new, the paint and door seals are clean, which makes it a good base for a small office, a shed or a secure tool store.',
    ],
    bestFor: ['Tool and equipment storage', 'Small site offices', 'Urban and tight-access lots'],
    related: ['10ft-used-shipping-container', '20ft-one-trip-shipping-container', '10ft-storage-container'],
    faq: { question: 'How much can a 10ft container hold?', answer: 'About 560 cubic feet inside, which is roughly the contents of a one-bedroom apartment, or a full set of tools and seasonal gear.' },
  }),
  build({
    slug: '10ft-used-shipping-container',
    categoryPath: '/10ft-shipping-containers-for-sale/',
    name: '10ft Used Shipping Container',
    size: '10', cond: 'wwt', price: 1750,
    kw: '8x10 shipping containers for sale', vol: '170', kd: '0',
    image: I.photo10Used, imageAlt: 'Used blue 10ft steel shipping container with surface rust and a USED label on its doors',
    summary: 'An inspected used 8x10 shipping container for sale (10ft long, 8ft wide) at our lowest entry price.',
    titleOverride: '8x10 Shipping Container for Sale | Used From $1,750',
    descOverride: 'Used 8x10 shipping containers for sale from $1,750. Wind and watertight, light-tested steel, delivered across the US. Sales only. Get a quote.',
    aboutHeading: 'About this 8x10 shipping container for sale',
    h1: '8x10 Shipping Containers for Sale: 10ft Used Shipping Container',
    description: [
      'A 10ft used wind and watertight container is the cheapest way to get a lockable steel box on your property.',
      'Cosmetic dents and surface marks are normal at this grade. Every unit is light-tested so the roof and walls do not leak.',
    ],
    bestFor: ['Low-cost secure storage', 'Backyard and garden storage', 'Hobby workshops'],
    related: ['10ft-one-trip-shipping-container', '10ft-storage-container', '20ft-used-shipping-container'],
    faq: { question: 'What does wind and watertight mean?', answer: 'It means the container has no holes or leaks and the doors close and seal properly. It may have cosmetic dents and surface rust.' },
  }),
  build({
    slug: '20ft-used-shipping-container',
    categoryPath: '/20ft-shipping-containers-for-sale/',
    name: '20ft Used Shipping Container',
    size: '20', cond: 'wwt', price: 1595,
    spec: { tareWeight: '4,920 lbs' },
    kw: 'second hand 20ft container', vol: '390', kd: '0',
    support: ['second hand 20 foot containers for sale'],
    image: I.photo20Used, imageAlt: 'Used blue 20ft steel shipping container with weathered paint on a container yard',
    gallery: [I.photo20UsedWwt],
    summary: 'Our best-selling second hand 20ft container: inspected, sealed and ready for delivery.',
    titleOverride: 'Second Hand 20ft Container for Sale | From {price}',
    descOverride: 'Buy a second hand 20ft container from {price}. Inspected wind and watertight steel with 1,172 cu ft inside, delivered across the US. Sales only.',
    aboutHeading: 'About this second hand 20ft container',
    h1: 'Second Hand 20ft Container: 20ft Used Shipping Container',
    description: [
      'The used 20ft container is the standard choice for storage, jobsites and farm use. At 1,172 cubic feet inside it holds a small workshop or the contents of a two-bedroom home.',
      'We inspect every unit for floor condition, roof leaks and door operation before dispatch.',
    ],
    bestFor: ['Home and farm storage', 'Jobsite storage', 'Container conversions on a budget'],
    related: ['20ft-cargo-worthy-shipping-container', '20ft-one-trip-shipping-container', '40ft-used-shipping-container'],
    faq: { question: 'Can a used 20ft container be modified?', answer: 'Yes. A wind and watertight unit is a good base for a shed, workshop or garage. Ask about our modified options for roll-up doors, windows and insulation.' },
  }),
  build({
    slug: '20ft-cargo-worthy-shipping-container',
    categoryPath: '/20ft-shipping-containers-for-sale/',
    name: '20ft Cargo-Worthy Shipping Container',
    size: '20', cond: 'cw', price: 1795,
    spec: { tareWeight: '4,810 lbs', maxPayload: '62,390 lbs' },
    kw: 'cargo worthy shipping container', vol: '260', kd: '0',
    image: I.prodCargoWorthy20, imageAlt: 'Weathered grey 20ft steel shipping container with lock-rod cargo doors on a gravel lot',
    summary: 'A used 20ft cargo worthy shipping container, surveyed for shipping by sea or rail and for long-term storage.',
    titleOverride: 'Cargo Worthy Shipping Container, 20ft | From {price}',
    descOverride: 'Buy a 20ft cargo worthy shipping container from {price}. Surveyed for sea or rail shipping and long-term storage, delivered in the US. Sales only.',
    aboutHeading: 'About this cargo worthy shipping container',
    description: [
      'A cargo-worthy container has passed a structural survey, which makes it suitable for shipping by sea or rail as well as storage.',
      'If you plan to ship goods, move the container later or want a higher grade than standard used, choose this one.',
    ],
    bestFor: ['Shipping goods by sea or rail', 'Long-term secure storage', 'Resale and relocation'],
    related: ['20ft-used-shipping-container', '20ft-one-trip-shipping-container', '20ft-high-cube-shipping-container'],
    faq: { question: 'Can I ship goods in a cargo-worthy container?', answer: 'Yes, it has been surveyed for transport use. Check with your shipping line or freight forwarder for their specific requirements.' },
  }),
  build({
    slug: '20ft-one-trip-shipping-container',
    categoryPath: '/20ft-shipping-containers-for-sale/',
    name: '20ft One-Trip Shipping Container',
    size: '20', cond: 'new', price: 2795,
    spec: { tareWeight: '4,630 lbs', maxPayload: '62,570 lbs' },
    kw: '20 shipping container for sale', vol: '390', kd: '2',
    support: ['20ft shipping container for sale near me'],
    image: I.photo20Standard, imageAlt: 'New blue 20ft one-trip steel shipping container on a paved container yard',
    summary: 'This 20 shipping container for sale is a one-trip 20ft unit in near-new condition, ideal for painting or conversion.',
    titleOverride: '20 Shipping Container for Sale | One-Trip From {price}',
    descOverride: '20 shipping container for sale in one-trip condition: a new 20ft steel box from {price}, ideal for conversion. Delivered across the US. Sales only.',
    aboutHeading: '20 shipping container for sale: one-trip grade',
    h1: '20 Shipping Container for Sale: 20ft One-Trip Shipping Container',
    description: [
      'One-trip containers have crossed the ocean once and are sold in almost new condition. Paint, panels and seals are clean.',
      'This is the preferred base for office, cabin and workshop conversions because the steel is straight and there is minimal rust to treat.',
    ],
    bestFor: ['Conversions and builds', 'Premium storage', 'Painted or branded units'],
    related: ['20ft-used-shipping-container', '20ft-high-cube-shipping-container', '20ft-container-office'],
    faq: { question: 'What is the difference between new and one-trip?', answer: 'A one-trip container made a single ocean voyage and is sold as new. It has nearly no wear compared with a used unit.' },
  }),
  build({
    slug: '20ft-high-cube-shipping-container',
    categoryPath: '/20ft-shipping-containers-for-sale/',
    name: '20ft High Cube Shipping Container',
    size: '20hc', cond: 'new', price: 3850,
    kw: '20ft high cube container', vol: '320', kd: '0',
    support: ['20 ft high cube shipping container for sale'],
    image: I.photo20HighCube, imageAlt: 'New blue 20ft high cube steel shipping container with a 9ft 6in height warning label',
    summary: 'A new 20ft high cube container, 9ft 6in tall, with an extra foot of headroom.',
    descOverride: 'Buy a 20ft high cube container from $3,850. New one-trip steel, 9ft 6in tall with an extra foot of headroom, delivered across the US. Sales only.',
    aboutHeading: 'About this 20ft high cube container',
    description: [
      'High cube containers are one foot taller than standard. That extra headroom helps with insulation, ceilings, shelving and taller equipment.',
      'This is the best 20ft base for homes, offices and workshops where interior height matters.',
    ],
    bestFor: ['Offices and workshops', 'Container homes', 'Tall equipment and racking'],
    related: ['20ft-one-trip-shipping-container', '40ft-high-cube-used-shipping-container', '20ft-container-office'],
    faq: { question: 'How tall is a 20ft high cube container?', answer: 'The exterior height is 9ft 6in. The interior height is about 8ft 10in, roughly a foot taller than a standard container.' },
  }),
  build({
    slug: '40ft-used-shipping-container',
    categoryPath: '/40ft-shipping-containers-for-sale/',
    name: '40ft Used Shipping Container',
    size: '40', cond: 'wwt', price: 1695,
    kw: '40ft used container for sale', vol: '110', kd: '0',
    support: [],
    image: I.photo40Used, imageAlt: 'Used blue 40ft steel shipping container with surface rust on a container yard',
    summary: 'A 40ft used container for sale with double the space of a 20ft for around 40 percent more money.',
    titleOverride: '40ft Used Container for Sale | From {price}',
    descOverride: '40ft used container for sale from {price}: inspected wind and watertight steel with 320 sq ft of floor space, delivered across the US. Sales only.',
    aboutHeading: 'About this 40ft used container for sale',
    h1: '40ft Used Shipping Container for Sale',
    description: [
      'A used 40ft container holds 2,390 cubic feet and is the standard choice for vehicles, bulk stock and large jobsites.',
      'We deliver 40ft units on tilt-bed trucks, so you do not need a crane when you have a clear approach.',
    ],
    bestFor: ['Vehicles and machinery', 'Bulk stock and inventory', 'Large jobsites'],
    related: ['40ft-cargo-worthy-shipping-container', '40ft-high-cube-used-shipping-container', '20ft-used-shipping-container'],
    faq: { question: 'How much clearance does a 40ft delivery need?', answer: 'Plan for about 100 feet of straight-line clearance for a tilt-bed delivery, plus enough width for the truck to maneuver.' },
  }),
  build({
    slug: '40ft-one-trip-shipping-container',
    categoryPath: '/40ft-shipping-containers-for-sale/',
    name: '40ft One-Trip Shipping Container',
    size: '40', cond: 'new', price: 3795,
    kw: 'buy 40 foot shipping container', vol: '1,900', kd: '1',
    support: ['buy shipping container 40ft', 'buy 40 ft shipping container'],
    image: I.photo40Standard, imageAlt: 'New blue 40ft one-trip steel shipping container on a paved container yard',
    summary: 'Buy a 40 foot shipping container in near-new one-trip condition, for buyers who want the best grade.',
    titleOverride: 'Buy 40 Foot Shipping Container | One-Trip From {price}',
    descOverride: 'Buy a 40 foot shipping container in one-trip condition from {price}. Near-new paint and door seals, delivered across the US. Sales only. Get a quote.',
    aboutHeading: 'Why buy this 40 foot shipping container',
    h1: 'Buy 40 Foot Shipping Container: 40ft One-Trip Shipping Container',
    description: [
      'This is a one-trip 40ft container in almost new condition. It suits premium storage and any project that starts with a clean steel shell.',
      'Request a delivered quote to see the full price with your ZIP code and site details.',
    ],
    bestFor: ['Premium storage', 'Large conversions', 'Branded and painted units'],
    related: ['40ft-used-shipping-container', '40ft-high-cube-one-trip-shipping-container', '40ft-cargo-worthy-shipping-container'],
    faq: { question: 'Should I buy a new or used 40ft container?', answer: 'Buy used if you only need secure storage and want the lowest price. Buy one-trip if you plan to convert, paint or resell it.' },
  }),
  build({
    slug: '40ft-cargo-worthy-shipping-container',
    categoryPath: '/40ft-shipping-containers-for-sale/',
    name: '40ft Cargo-Worthy Shipping Container',
    size: '40', cond: 'cw', price: 1895,
    kw: '40 containers for sale', vol: '320', kd: '1',
    image: I.photo40Used, imageAlt: 'Weathered blue 40ft used steel shipping container with surface rust on a container yard',
    summary: 'Cargo-worthy 40 containers for sale: a surveyed 40ft unit suitable for storage or shipment.',
    titleOverride: '40 Containers for Sale | Cargo-Worthy 40ft From {price}',
    descOverride: '40 containers for sale in cargo-worthy grade: a surveyed 40ft steel unit from {price} for storage or shipment. Delivered across the US. Sales only.',
    aboutHeading: 'Cargo-worthy 40 containers for sale',
    h1: '40 Containers for Sale: 40ft Cargo-Worthy Shipping Container',
    description: [
      'A cargo-worthy 40ft container is a step above wind and watertight. It passed a structural survey and is suitable for transport as well as storage.',
      'It is a good mid-price option when you want a surveyed box without paying one-trip prices.',
    ],
    bestFor: ['Storage with a resale plan', 'Shipping goods', 'Quality-conscious buyers'],
    related: ['40ft-used-shipping-container', '40ft-one-trip-shipping-container', '40ft-storage-container'],
    faq: { question: 'Can I move a cargo-worthy container later?', answer: 'Yes. Because it is surveyed for transport, you can sell or ship it later without re-inspection in most cases.' },
  }),
  build({
    slug: '40ft-high-cube-used-shipping-container',
    categoryPath: '/40ft-high-cube-shipping-containers-for-sale/',
    name: '40ft High Cube Used Shipping Container',
    size: '40hc', cond: 'wwt', price: 1895,
    kw: '40ft high cube container for sale', vol: '260', kd: '8',
    support: ['40 ft high cube container'],
    image: I.container40HcUsed, imageAlt: 'Used navy 40ft high cube steel container with a USED label and surface rust on a container yard',
    summary: 'A used 40ft high cube container for sale: 2,700 cubic feet and 9ft 6in tall, our most popular 40ft size.',
    titleOverride: '40ft High Cube Container for Sale | Used From {price}',
    descOverride: '40ft high cube container for sale from {price}: inspected wind and watertight steel, 2,700 cu ft and 9ft 6in tall. Delivered in the US. Sales only.',
    aboutHeading: 'About this 40ft high cube container for sale',
    h1: '40ft High Cube Used Shipping Container for Sale',
    description: [
      'The 40ft high cube is the workhorse of container buyers. The extra foot of height adds about 13 percent more cubic volume than a standard 40ft.',
      'It is the preferred shell for garages, workshops and container homes.',
    ],
    bestFor: ['Garages and workshops', 'Container homes', 'High-volume storage'],
    related: ['40ft-high-cube-one-trip-shipping-container', '40ft-used-shipping-container', '40ft-storage-container', '53ft-high-cube-shipping-container'],
    faq: { question: 'How tall is a 40ft high cube?', answer: 'The exterior height is 9ft 6in and the interior height is about 8ft 10in.' },
  }),
  build({
    slug: '40ft-high-cube-one-trip-shipping-container',
    categoryPath: '/40ft-high-cube-shipping-containers-for-sale/',
    name: '40ft High Cube One-Trip Shipping Container',
    size: '40hc', cond: 'new', price: 3995,
    kw: '40 ft high cube shipping container for sale', vol: '210', kd: '0',
    support: [],
    image: I.photo40HighCube, imageAlt: 'New blue 40ft high cube one-trip steel shipping container on a container yard',
    summary: 'A near-new 40 ft high cube shipping container for sale, the best starting point for container homes and offices.',
    titleOverride: '40ft High Cube Shipping Container for Sale | {price}',
    descOverride: '40 ft high cube shipping container for sale in one-trip condition from {price}. The best base for container homes and offices. Delivered in the US.',
    aboutHeading: 'About this 40ft high cube shipping container for sale',
    h1: '40ft High Cube One-Trip Shipping Container for Sale',
    description: [
      'This one-trip 40ft high cube is the premium shell for conversions. Straight panels and clean paint reduce prep time.',
      'The taller interior leaves space for insulation and a standard ceiling while still giving comfortable headroom.',
    ],
    bestFor: ['Container homes', 'Premium garages and offices', 'Retail pop-ups'],
    related: ['40ft-high-cube-used-shipping-container', '40ft-one-trip-shipping-container', '20ft-high-cube-shipping-container', '53ft-high-cube-shipping-container'],
    faq: { question: 'Is a high cube worth the extra cost?', answer: 'If you plan to insulate or build out the interior, yes. The extra height gives you usable headroom after finishes are added.' },
  }),
  build({
    slug: '53ft-high-cube-shipping-container',
    categoryPath: '/shipping-containers-for-sale/',
    name: '53ft High Cube Shipping Container',
    size: '53hc', cond: 'wwt', price: 6900,
    kw: '53 ft container for sale', vol: '170', kd: '0',
    image: I.photo53HighCube, imageAlt: 'Navy 53ft high cube steel shipping container with a 53 HC label on a container yard',
    summary: 'The longest standard box we sell: a 53 ft container for sale with 3,544 cubic feet of secure steel space.',
    titleOverride: '53 ft Container for Sale | High Cube From $6,900',
    descOverride: '53 ft container for sale from $6,900: a used wind and watertight high cube with 3,544 cu ft of secure space. Delivered across the US. Sales only.',
    aboutHeading: 'About this 53 ft container for sale',
    h1: '53 ft Container for Sale: 53ft High Cube Shipping Container',
    description: [
      'A 53ft container is the domestic trailer length. It gives the largest single storage volume available and is a good fit for warehouses, retail overflow and big farms.',
      'Delivery needs more clearance than a 40ft, so we recommend a site survey before you order.',
    ],
    bestFor: ['Warehouse overflow', 'Large farms and ranches', 'Long-run storage'],
    related: ['40ft-high-cube-used-shipping-container', '40ft-used-shipping-container', '40ft-storage-container'],
    faq: { question: 'Can a 53ft container be delivered anywhere?', answer: 'Not always. It needs a long, wide approach and a flat pad. A site survey will confirm access before delivery.' },
  }),
  build({
    slug: '10ft-storage-container',
    categoryPath: '/storage-containers-for-sale/',
    name: '10ft Storage Container',
    size: '10', cond: 'wwt', price: 1950,
    kw: '10ft storage containers for sale', vol: '110', kd: '0',
    image: I.photo10Storage, imageAlt: 'Grey 10ft steel storage container with lockable cargo doors',
    summary: 'A small lockable 10ft storage container for sale, for homes, farms and small businesses.',
    descOverride: '10ft storage containers for sale from $1,950: lockable wind and watertight steel for homes, farms and small businesses. Delivered across the US.',
    aboutHeading: 'About this 10ft storage container for sale',
    h1: '10ft Storage Container for Sale',
    description: [
      'A 10ft storage container fits where space is limited and offers steel security for tools, seasonal gear and stock.',
      'Add a lockbox for extra protection against bolt cutters.',
    ],
    bestFor: ['Home storage', 'Small business stock', 'Tools and seasonal gear'],
    related: ['10ft-used-shipping-container', '20ft-storage-container', '10ft-one-trip-shipping-container'],
    faq: { question: 'How do I lock a storage container?', answer: 'Use a heavy-duty padlock with a lock box or a purpose-made container lock. Our team can recommend options when you order.' },
  }),
  build({
    slug: '20ft-storage-container',
    categoryPath: '/storage-containers-for-sale/',
    name: '20ft Storage Container',
    size: '20', cond: 'wwt', price: 1595,
    spec: { tareWeight: '4,810 lbs', maxPayload: '62,390 lbs' },
    kw: 'metal storage containers for sale', vol: '320', kd: '0',
    support: ['steel storage containers for sale'],
    image: I.photo20Storage, imageAlt: 'Grey 20ft steel storage container with lockable cargo doors',
    summary: 'The standard 20ft unit among our metal storage containers for sale: secure, weatherproof and delivered.',
    titleOverride: 'Metal Storage Containers for Sale | 20ft From {price}',
    descOverride: 'Metal storage containers for sale from {price}: a 20ft wind and watertight steel unit, secure and weatherproof. Delivered across the US. Sales only.',
    aboutHeading: 'About this 20ft metal storage container for sale',
    h1: 'Metal Storage Containers for Sale: 20ft Storage Container',
    description: [
      'A 20ft storage container is a common choice for storing furniture, equipment, vehicles or stock. It holds 1,172 cubic feet inside.',
      'We inspect every unit for leaks and door operation, then deliver it to your pad on a tilt-bed truck.',
    ],
    bestFor: ['Household moves and storage', 'Equipment and stock', 'Farm and ranch use'],
    related: ['20ft-used-shipping-container', '40ft-storage-container', '10ft-storage-container'],
    faq: { question: 'Will water get into a steel storage container?', answer: 'Not if it is wind and watertight and sits on a level base. Raise it slightly on blocks so water drains away from the floor.' },
  }),
  build({
    slug: '40ft-storage-container',
    categoryPath: '/storage-containers-for-sale/',
    name: '40ft Storage Container',
    size: '40', cond: 'wwt', price: 1695,
    kw: '40ft storage containers for sale', vol: '170', kd: '0',
    image: I.photo40Storage, imageAlt: 'Grey 40ft steel storage container with lockable cargo doors on a container yard',
    summary: 'A 40ft storage container for sale, sized for vehicles, machinery and bulk stock.',
    descOverride: '40ft storage containers for sale from {price}: wind and watertight steel for vehicles, machinery and bulk stock. Delivered across the US. Sales only.',
    aboutHeading: 'About this 40ft storage container for sale',
    h1: '40ft Storage Container for Sale',
    description: [
      'A 40ft storage container gives 2,390 cubic feet of secure space. It holds vehicles, boats, machinery or entire warehouse lots.',
      'Choose the high cube version if you need more height for racking or tall loads.',
    ],
    bestFor: ['Vehicles and boats', 'Machinery', 'Bulk inventory'],
    related: ['40ft-used-shipping-container', '20ft-storage-container', '40ft-high-cube-used-shipping-container', '53ft-high-cube-shipping-container'],
    faq: { question: 'Can I store a vehicle in a 40ft container?', answer: 'Yes. A standard car or pickup fits easily. Use a ramp if the container floor is above ground level.' },
  }),
  build({
    slug: '20ft-container-office',
    categoryPath: '/shipping-container-offices/',
    name: '20ft Container Office',
    size: '20', cond: 'mod', price: 11400,
    kw: 'shipping container office for sale', vol: '590', kd: '0',
    image: I.prodOffice20, gallery: [I.prodOffice20Side], imageAlt: 'White 20ft shipping container office with a steel man door and two shuttered windows',
    summary: 'A finished 20ft shipping container office for sale, insulated, with HVAC, power and lighting.',
    titleOverride: 'Shipping Container Office for Sale | 20ft From $11,400',
    descOverride: 'Shipping container office for sale from $11,400: a 20ft unit, insulated, wired and fitted with HVAC and lighting. Delivered in the US. Sales only.',
    aboutHeading: 'About this shipping container office for sale',
    h1: 'Shipping Container Office for Sale: 20ft Container Office',
    description: [
      'This 20ft office container is built from a one-trip steel box, insulated with closed-cell spray foam and finished inside with durable walls and flooring.',
      'It comes with windows, a steel man door, LED lighting, outlets and a mini-split heat and cool system.',
    ],
    bestFor: ['Jobsite offices', 'Farm and ranch offices', 'Small business and school use'],
    related: ['20ft-high-cube-shipping-container', '20ft-roll-up-door-workshop', '20ft-container-cabin'],
    faq: { question: 'Does the office come with HVAC?', answer: 'Yes. A mini-split heat and cool system is included as standard. You supply electrical power to the hookup point.' },
  }),
  build({
    slug: '20ft-roll-up-door-workshop',
    categoryPath: '/shipping-container-workshops/',
    name: '20ft Roll-Up Door Workshop',
    size: '20', cond: 'mod', price: 13200,
    kw: 'workshop shipping container garage', vol: '210', kd: '0',
    image: I.modifiedWorkshop, imageAlt: 'Charcoal steel container workshop with an open roll-up door and clerestory windows',
    summary: 'A 20ft workshop shipping container garage with an 8ft roll-up door, power and work lighting.',
    titleOverride: 'Workshop Shipping Container Garage | 20ft From $13,200',
    descOverride: 'A workshop shipping container garage from $13,200: 20ft, with an 8ft roll-up door, power and work lighting. Delivered across the US. Sales only.',
    aboutHeading: 'About this workshop shipping container garage',
    h1: 'Workshop Shipping Container Garage: 20ft Roll-Up Door Workshop',
    description: [
      'A framed roll-up door makes this container easy to load and unload. Inside you get insulation, outlets and LED work lights.',
      'Add a workbench, shelving or a compressor and you have a secure workspace anywhere you can place a truck.',
    ],
    bestFor: ['Woodworking and hobby work', 'Auto and bike repair', 'Tool storage with a workbench'],
    related: ['20ft-container-office', '40ft-roll-up-door-garage', '20ft-container-shed'],
    faq: { question: 'Is the roll-up door lockable?', answer: 'Yes. The door has a lock bar and a steel man door provides separate lockable access.' },
  }),
  build({
    slug: '40ft-roll-up-door-garage',
    categoryPath: '/shipping-container-garages/',
    name: '40ft High Cube Garage Container',
    size: '40hc', cond: 'mod', price: 14900,
    features: [
      { label: 'Fabricated in Our US Shops', detail: 'Every cutout is boxed in structural steel tubing and seam-welded.' },
      { label: 'Roll-Up Side Doors', detail: 'Framed roll-up doors along the side give separate bays for vehicles, equipment and tools.' },
      { label: 'Delivered Ready to Place', detail: 'Arrives on a flatbed and sets onto piers, blocks or a slab.' },
    ],
    kw: 'prefab garage', vol: '9900', kd: '1',
    image: I.prodGarage40, gallery: [I.prodGarage40Open], imageAlt: 'Grey 40ft steel container garage with framed roll-up doors along its side',
    summary: 'A prefab garage built from a 40ft high cube container, with framed roll-up doors along the side for vehicles and workshop use.',
    titleOverride: 'Prefab Garage | 40ft High Cube Container From $14,900',
    descOverride: 'A prefab garage built from a 40ft high cube container, from $14,900. Roll-up side doors for vehicles and workshop use. Delivered in the US. Sales only.',
    aboutHeading: 'About this prefab garage',
    h1: 'Prefab Garage: 40ft High Cube Garage Container',
    description: [
      'This garage is a 40ft container with framed roll-up doors cut into the long side, so you can park or load from more than one bay. The taller interior leaves room for lifts and shelves.',
      'Add lighting, outlets and insulation to turn it into a heated workspace.',
    ],
    bestFor: ['Cars, trucks and bikes', 'Boats and trailers', 'Heated workshop use'],
    related: ['20ft-roll-up-door-workshop', '40ft-high-cube-used-shipping-container', '40ft-storage-container'],
    faq: { question: 'Can I add electricity to the garage?', answer: 'Yes. Lighting, outlets and a breaker panel can be added. A licensed electrician should complete the final hookup.' },
  }),
  build({
    slug: '20ft-container-shed',
    categoryPath: '/shipping-container-sheds/',
    name: '20ft Container Shed',
    size: '20', cond: 'mod', price: 6350,
    features: [
      { label: 'Fabricated in Our US Shops', detail: 'Every cutout is boxed in structural steel tubing and seam-welded.' },
      { label: 'Lockable Cargo Doors', detail: 'Steel cargo doors with lock rods keep tools and equipment secure.' },
      { label: 'Delivered Ready to Place', detail: 'Arrives on a flatbed and sets onto piers, blocks or a slab.' },
    ],
    kw: 'metal storage shed', vol: '6600', kd: '1',
    support: [],
    image: I.prodShed20, imageAlt: 'Red 20ft steel container used as a storage shed beside a brick building',
    summary: 'A durable metal storage shed made from a 20ft steel container, with lockable cargo doors and shelving options.',
    titleOverride: 'Metal Storage Shed | 20ft Container Shed From $6,350',
    descOverride: 'A metal storage shed built from a 20ft steel container, from $6,350. Lockable cargo doors and shelving options. Delivered across the US. Sales only.',
    aboutHeading: 'About this metal storage shed',
    h1: 'Metal Storage Shed: 20ft Container Shed',
    description: [
      'This container shed is a 20ft steel box with lockable cargo doors at one end. It will not rot or warp like a wooden shed.',
      'Add shelving, a window or a custom paint finish to match your property.',
    ],
    bestFor: ['Yard and garden storage', 'Farm tools and feed', 'Small business stock'],
    related: ['10ft-container-shed', '20ft-storage-container', '20ft-roll-up-door-workshop'],
    faq: { question: 'Will a container shed get hot in summer?', answer: 'Steel can get warm in direct sun. Vents, a light paint color and shade reduce heat. Insulation is an option for working spaces.' },
  }),
  build({
    slug: '10ft-container-shed',
    categoryPath: '/shipping-container-sheds/',
    name: '10ft Container Shed',
    size: '10', cond: 'mod', price: 4950,
    features: [
      { label: 'Fabricated in Our US Shops', detail: 'Every cutout is boxed in structural steel tubing and seam-welded.' },
      { label: 'Roll-Up Door', detail: 'A roll-up door opens the full front for easy loading.' },
      { label: 'Delivered Ready to Place', detail: 'Arrives on a flatbed and sets onto piers, blocks or a slab.' },
    ],
    kw: 'small metal shed', vol: '1900', kd: '0',
    image: I.prodShed10, imageAlt: 'Navy 10ft steel container shed with a white roll-up door',
    summary: 'A compact small metal shed made from a 10ft steel container, for small yards and urban lots.',
    titleOverride: 'Small Metal Shed | 10ft Container Shed From $4,950',
    descOverride: 'A small metal shed built from a 10ft steel container, from $4,950. Lockable and weatherproof for small yards. Delivered in the US. Sales only.',
    aboutHeading: 'About this small metal shed',
    h1: 'Small Metal Shed: 10ft Container Shed',
    description: [
      'The 10ft container shed fits a backyard or garden where space is tight. It has a roll-up door across the front for easy access.',
      'Choose a painted finish for a clean look in a residential setting.',
    ],
    bestFor: ['Backyard storage', 'Garden tools', 'Small business stock'],
    related: ['20ft-container-shed', '10ft-storage-container', '10ft-used-shipping-container'],
    faq: { question: 'Can a 10ft container shed be placed in a backyard?', answer: 'Often yes, but rules vary. Some HOAs and cities regulate accessory structures. Check local requirements first.' },
  }),
  build({
    slug: '20ft-container-cabin',
    categoryPath: '/shipping-container-cabins/',
    name: '20ft Container Cabin',
    size: '20', cond: 'mod', price: 34900,
    kw: 'tiny cabin', vol: '4400', kd: '22',
    image: I.prodCabin20, gallery: [I.prodCabin20Inside], imageAlt: 'Blue 20ft shipping container cabin with large glass windows and its end doors open on a lawn',
    summary: 'A finished tiny cabin built from a 20ft container, with a sleeping area, kitchenette and bath.',
    titleOverride: 'Tiny Cabin | 20ft Container Cabin From $34,900',
    descOverride: 'A tiny cabin built from a 20ft steel container, from $34,900. Finished with a sleeping area, kitchenette and bath. Delivered in the US. Sales only.',
    aboutHeading: 'About this tiny cabin',
    h1: 'Tiny Cabin: 20ft Container Cabin',
    description: [
      'This 20ft container cabin is finished inside and ready for utility hookups. It suits hunting land, weekend retreats and guest quarters.',
      'Add an off-grid package with solar, battery storage and a water system for remote sites.',
    ],
    bestFor: ['Hunting land and recreation', 'Guest quarters', 'Off-grid retreats'],
    related: ['20ft-tiny-container-home', '20ft-container-office', '20ft-high-cube-shipping-container'],
    faq: { question: 'Can the cabin run off-grid?', answer: 'Yes. A solar, battery, water and heating package can be added for properties without utilities.' },
  }),
  build({
    slug: '20ft-tiny-container-home',
    categoryPath: '/tiny-house-container-homes/',
    name: '20ft Tiny Container Home',
    size: '20', cond: 'mod', price: 42900,
    kw: 'tiny house for sale', vol: '27100', kd: '0',
    support: [],
    image: I.prodTiny, imageAlt: 'Turquoise shipping container home with large glass windows',
    summary: 'A tiny house for sale built from a 20ft container: 160 square feet with kitchen, bath and sleeping area.',
    titleOverride: 'Tiny House for Sale | 20ft Container Home From $42,900',
    descOverride: 'Tiny house for sale from $42,900: a 160 sq ft, 20ft container home with kitchen, bath and sleeping area. Delivered across the US. Sales only.',
    aboutHeading: 'About this tiny house for sale',
    h1: 'Tiny House for Sale: 20ft Tiny Container Home',
    description: [
      'This single-module tiny home is built from a one-trip steel container and finished inside. It has a full bathroom, a compact kitchen and a sleeping area.',
      'It arrives ready to connect to utilities, so site work is limited to the foundation and hookups.',
    ],
    bestFor: ['Primary tiny living', 'Guest houses and ADUs', 'Short-term rentals'],
    related: ['20ft-container-cabin', '20ft-container-office', '40ft-high-cube-one-trip-shipping-container'],
    faq: { question: 'Is this a legal dwelling?', answer: 'It depends on your local zoning and building codes. Many areas allow accessory dwellings with the right permits. Check with your planning office.' },
  }),
  build({
    slug: '20ft-container-pool',
    categoryPath: '/shipping-container-pools/',
    name: '20ft Container Plunge Pool',
    size: '20', cond: 'mod', price: 24500,
    features: [
      { label: 'Fabricated in Our US Shops', detail: 'Every cutout is boxed in structural steel tubing and seam-welded.' },
      { label: 'Pool-Grade Lining', detail: 'The container is reinforced and sealed with a pool-grade lining.' },
      { label: 'Delivered Ready to Place', detail: 'Arrives on a flatbed and sets onto piers, blocks or a slab.' },
    ],
    kw: 'above ground shipping container pool', vol: '210', kd: '6',
    support: [],
    image: I.photoPool, imageAlt: 'Shipping container pool set into a backyard patio with steps and lounge chairs',
    summary: 'A 20ft steel container converted into an above ground shipping container pool for plunging and cooling off.',
    titleOverride: 'Above Ground Shipping Container Pool | 20ft $24,500',
    descOverride: 'An above ground shipping container pool from $24,500: a 20ft steel container converted into a plunge pool. Delivered across the US. Sales only.',
    aboutHeading: 'About this above ground shipping container pool',
    h1: 'Above Ground Shipping Container Pool: 20ft Container Plunge Pool',
    description: [
      'This plunge pool starts with a one-trip container, reinforced and sealed with a pool-grade lining. It is delivered ready to place on a prepared pad.',
      'Add a deck, steps, a viewing window or a heater package from the options list.',
    ],
    bestFor: ['Small backyards', 'Plunge and cooling pools', 'Quick installation projects'],
    related: ['40ft-container-swim-pool', '20ft-container-cabin', '20ft-container-office'],
    faq: { question: 'How long does it take to install?', answer: 'Once the shell is delivered and the pad is ready, set and fill can take just a few days. Fabrication takes 8 to 12 weeks.' },
  }),
  build({
    slug: '40ft-container-swim-pool',
    categoryPath: '/shipping-container-pools/',
    name: '40ft Container Swim Pool',
    size: '40', cond: 'mod', price: 36500,
    features: [
      { label: 'Fabricated in Our US Shops', detail: 'Every cutout is boxed in structural steel tubing and seam-welded.' },
      { label: 'Above Ground or In-Ground', detail: 'Set it above ground with a deck, or recess it into the ground for a flush finish.' },
      { label: 'Delivered Ready to Place', detail: 'Arrives on a flatbed and sets onto piers, blocks or a slab.' },
    ],
    kw: 'inground shipping container pool', vol: '260', kd: '2',
    support: ['in-ground shipping container pool'],
    image: I.photo40Pool, imageAlt: '40ft shipping container pool with a glass side panel, lit at dusk beside a backyard deck',
    gallery: [I.photo40PoolSide],
    summary: 'A 40ft inground shipping container pool with space for lap swimming, also available above ground.',
    titleOverride: 'Inground Shipping Container Pool | 40ft From $36,500',
    descOverride: 'An inground shipping container pool from $36,500: a 40ft steel swim pool with room for lap swimming. Delivered across the US. Sales only.',
    aboutHeading: 'About this inground shipping container pool',
    h1: 'Inground Shipping Container Pool: 40ft Container Swim Pool',
    description: [
      'The 40ft swim pool gives you a full 40 feet of water length. It can be set above ground with a deck, or recessed into the ground for a flush finish.',
      'A site survey and engineer review are recommended for in-ground installs.',
    ],
    bestFor: ['Lap swimming', 'Family backyard pools', 'Resort and rental properties'],
    related: ['20ft-container-pool', '20ft-container-cabin', '20ft-tiny-container-home'],
    faq: { question: 'Can the pool be set into the ground?', answer: 'Yes. In-ground installs need excavation, drainage and an engineered base. We recommend a site survey before ordering.' },
  }),
];

export const PRODUCT_PAGES: ProductPageData[] = [...BASE_PRODUCT_PAGES, ...CATALOG_PRODUCTS];

export const PRODUCT_BY_SLUG: Record<string, ProductPageData> = Object.fromEntries(
  PRODUCT_PAGES.map((p) => [p.slug, p]),
);
