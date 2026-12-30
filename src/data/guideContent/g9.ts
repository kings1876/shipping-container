import { GuidePageData } from '../../types/seo';
import { DELIVERY_RATES, US_STATES } from '../deliveryRates';
import { PRODUCT_BY_SLUG } from '../products';
import { SIZES } from '../sizes';
import { img, price } from './helpers';

const FIFTY_THREE = '53-foot-shipping-container-for-sale';
const AFFORDABLE = 'affordable-shipping-containers';
const usd = (n: number) => `$${n.toLocaleString('en-US')}`;
const delivery = (code: string) => (DELIVERY_RATES[code] === 0 ? 'Free' : usd(DELIVERY_RATES[code]));
const unit = (slug: string) => {
  const p = PRODUCT_BY_SLUG[slug];
  if (!p) throw new Error(`g9 unit(): unknown product slug "${slug}"`);
  return p.priceFrom;
};
const cuft = (v: string) => parseInt(v.replace(/[^\d]/g, ''), 10);
const perCuFt = (slug: string, volume: string) => `$${(unit(slug) / cuft(volume)).toFixed(2)}`;
const perSqFt = (slug: string, sqft: number) => `$${(unit(slug) / sqft).toFixed(2)}`;

export const GUIDES_GROUP_9: GuidePageData[] = [
  // ------------------------------------------------------------------ 20. 53 FOOT FOR SALE (transactional)
  {
    slug: FIFTY_THREE,
    path: `/guides/${FIFTY_THREE}/`,
    category: 'buying-delivery',
    navLabel: '53 Foot Container for Sale',
    h1: '53 Foot Shipping Container for Sale: Price, Size and How to Buy',
    title: '53 Foot Shipping Container for Sale: Price & Free Quote',
    metaDescription:
      'Looking for a 53 foot shipping container for sale? See the price, inside size, delivery cost by state, site access needs and how to get a free quote.',
    primaryKeyword: '53 foot shipping container for sale',
    keywordMetrics: '140 / KD 0',
    supportingKeywords: ['53 foot container', '53 ft shipping container for sale'],
    publishedDate: '2026-12-16',
    updatedDate: '2026-12-16',
    summary: `A 53 foot shipping container for sale is the longest standard box you can buy, with about 3,544 cubic feet of steel storage in one unit. This guide shows its exact size, the current price, what delivery adds by state, the site access a 53ft needs, and how to get a free quote.`,
    heroImage: img(FIFTY_THREE, 'hero', 'White semi truck pulling a long trailer on an open road at sunset'),
    keyTakeaways: [
      `A 53 foot container is 53 feet long, 8 feet 6 inches wide and 9 feet 6 inches tall outside, and holds about 3,544 cubic feet.`,
      `Our 53ft high cube starts at ${price('53ft-high-cube-shipping-container')}. You pay more per cubic foot than for a 40ft, in return for the most space in a single unit.`,
      `A 53ft needs a long, wide, level approach and extra overhead clearance. Check your access before you order.`,
      `Delivery is priced by state. Request a free delivered quote with your ZIP code.`,
    ],
    sections: [
      {
        heading: `53 foot shipping container for sale: what you are buying`,
        paragraphs: [
          `Buyers who search for a 53 foot shipping container for sale usually need one thing: the most storage in a single steel box. A 53ft container is the length of a full-size domestic freight trailer, so it holds far more than a 40ft. It suits warehouse overflow, retail stock, farm and ranch storage, and long-term bulk storage where you want one lockable unit instead of two.`,
          `The 53ft is a high cube, which means it stands 9 feet 6 inches tall. That height gives you more headroom for racking and pallets. If you are still comparing lengths, the [container size guide](/guides/shipping-container-sizes/) sets them side by side.`,
        ],
        table: {
          caption: `53ft high cube container dimensions`,
          headers: ['Measure', '53ft high cube'],
          rows: [
            ['Outside length × width × height', SIZES['53hc'].extDimensions],
            ['Inside length × width × height', SIZES['53hc'].intDimensions],
            ['Door opening (width × height)', SIZES['53hc'].doorOpening],
            ['Inside volume', SIZES['53hc'].cubicVolume],
            ['Empty weight', SIZES['53hc'].tareWeight],
            ['Maximum payload', SIZES['53hc'].maxPayload],
          ],
        },
      },
      {
        heading: `53 foot container price and what you get per dollar`,
        paragraphs: [
          `The [53ft high cube shipping container](/products/53ft-high-cube-shipping-container/) is a used, wind and watertight unit with a starting price of ${price('53ft-high-cube-shipping-container')}. A 53ft costs more per cubic foot than a 40ft, so it only makes sense when you need the length and the extra space in one lockable unit. Here is how the cost per cubic foot compares with our other containers:`,
        ],
        table: {
          caption: `Starting price per cubic foot of inside space`,
          headers: ['Container', 'Starting price', 'Inside volume', 'Price per cubic foot'],
          rows: [
            ['[53ft high cube](/products/53ft-high-cube-shipping-container/)', price('53ft-high-cube-shipping-container'), SIZES['53hc'].cubicVolume, perCuFt('53ft-high-cube-shipping-container', SIZES['53hc'].cubicVolume)],
            ['[40ft high cube used](/products/40ft-high-cube-used-shipping-container/)', price('40ft-high-cube-used-shipping-container'), SIZES['40hc'].cubicVolume, perCuFt('40ft-high-cube-used-shipping-container', SIZES['40hc'].cubicVolume)],
            ['[40ft used](/products/40ft-used-shipping-container/)', price('40ft-used-shipping-container'), SIZES['40'].cubicVolume, perCuFt('40ft-used-shipping-container', SIZES['40'].cubicVolume)],
            ['[20ft used](/products/20ft-used-shipping-container/)', price('20ft-used-shipping-container'), SIZES['20'].cubicVolume, perCuFt('20ft-used-shipping-container', SIZES['20'].cubicVolume)],
          ],
        },
        quoteAfter: true,
      },
      {
        heading: `Is a 53ft container better than a 40ft?`,
        paragraphs: [
          `A 53ft gives you about 800 more cubic feet than a 40ft high cube, but it also needs more of everything else: a longer pad, a wider turning area and a clear approach. If your site has the room, one 53ft is simpler to lock, manage and insure than two smaller boxes. If access is tight, a [40ft container](/guides/40-foot-shipping-container-for-sale/) or a [40ft high cube](/guides/40ft-high-cube-shipping-container/) is the easier delivery.`,
        ],
        image: img(FIFTY_THREE, '1', `Semi truck pulling a long white trailer across dry golden hills`, `A 53ft container is the length of a full freight trailer, so plan the approach as you would for a semi.`),
      },
      {
        heading: `How much does it cost to deliver a 53ft container?`,
        paragraphs: [
          `A 53ft container is delivered by truck from our Houston, TX yard, and the delivery price depends on your state. Delivery is free to Texas addresses. These are examples of the delivery price per container:`,
        ],
        table: {
          caption: `Example delivery prices per container`,
          headers: ['Delivery state', 'Delivery price'],
          rows: ['TX', 'OK', 'GA', 'IL', 'NY', 'CA'].map((c) => [US_STATES[c], delivery(c)]),
        },
      },
      {
        heading: `Is your site ready for a 53 foot container?`,
        paragraphs: [`A 53ft is the most demanding container to deliver. Before you order, check:`],
        bulletPoints: [
          `**Approach:** a long, straight, wide route with no tight bends. Think of the route a full freight trailer would take.`,
          `**Overhead clearance:** the container stands 9 feet 6 inches high on the truck, plus the trailer bed, so check wires and low branches.`,
          `**Pad:** firm, level and well drained, at least 55 by 12 feet, with room for the truck to position and unload.`,
          `**Ground:** soft or sloping ground can stop a delivery, so improve it first.`,
        ],
        image: img(FIFTY_THREE, '2', `Three white semi trailers backed up to warehouse loading docks`, `Plan the same turning space and level ground a loading dock gives a trailer.`),
      },
      {
        heading: `How to buy a 53ft container with a free quote`,
        paragraphs: [`You can buy a 53 foot container from our site without a phone call. Because access matters more with this size, we recommend a quick access check first:`],
        bulletPoints: [
          `**Open the product page** for the [53ft high cube container](/products/53ft-high-cube-shipping-container/) and read the access notes.`,
          `**Request your free quote** with the button on this page or on the product page. Tell us your delivery ZIP code and how many you need.`,
          `**We reply with your delivered total,** usually within one business day: the container price, the delivery cost for your ZIP code and sales tax.`,
          `**Approve the quote and pay** by bank wire / ACH, Zelle or cryptocurrency. We schedule delivery as soon as payment is received. If you are unsure about access, we confirm it with you before delivery.`,
        ],
        quoteAfter: true,
      },
      {
        heading: `What to check before you pay`,
        paragraphs: [
          `Confirm the size, the condition and the access in writing before you pay, and ask for photos of the exact unit. Look at the floor, the roof and the door seals. The [used container checklist](/guides/buying-a-used-shipping-container-checklist/) walks through every check, and the [grades guide](/guides/shipping-container-grades-explained/) explains each label. Our containers include a delivery inspection right and a structural weather-tightness warranty, set out on the [shipping and returns page](/shipping-returns/).`,
        ],
      },
      {
        heading: `What do buyers use a 53ft container for?`,
        paragraphs: [`The size suits big, long-term storage jobs:`],
        bulletPoints: [
          `**Warehouse and retail overflow** for stock you need on site but not in the building.`,
          `**Farm and ranch storage** for feed, equipment and supplies. See [storage containers for sale](/storage-containers-for-sale/).`,
          `**Seasonal and bulk storage** for events, contractors and inventory.`,
        ],
      },
      {
        heading: `Sales tax, payment and what happens next`,
        paragraphs: [
          `Prices on the site do not include sales tax. Tax is calculated from your delivery ZIP code and added to the payment details we email you. The full policy is on the [shipping and returns page](/shipping-returns/). If you would rather talk it through first, request a free quote and our sales team will reply from our sales address, usually within one business day.`,
          `Browse the full range of [shipping containers for sale](/shipping-containers-for-sale/) if you also need another size.`,
        ],
      },
    ],
    featuredProducts: ['53ft-high-cube-shipping-container', '40ft-high-cube-used-shipping-container', '40ft-used-shipping-container', '40ft-storage-container'],
    leadModel: '53ft shipping container',
    faqs: [
      {
        question: `How much does a 53 foot shipping container cost?`,
        answer: `Our 53ft high cube shipping container starts at ${price('53ft-high-cube-shipping-container')}. Delivery is extra and priced by state, and sales tax is added to the payment details.`,
      },
      {
        question: `How big is a 53 foot container?`,
        answer: `It is 53 feet long, 8 feet 6 inches wide and 9 feet 6 inches tall outside. Inside it is about 52 feet 5 inches long and holds about 3,544 cubic feet.`,
      },
      {
        question: `Can a 53ft container be delivered anywhere?`,
        answer: `Not always. It needs a long, wide approach, overhead clearance and a flat pad. Check your access before you order, or request a free quote and we will confirm it with you.`,
      },
      {
        question: `How much does it cost to deliver a 53 foot container?`,
        answer: `Delivery is priced by state from our Houston, TX yard. It is free to Texas, ${delivery('OK')} to Oklahoma, ${delivery('GA')} to Georgia and ${delivery('CA')} to California.`,
      },
      {
        question: `Can I buy a 53ft container online?`,
        answer: `Yes. Request a free quote on the product page or with the quote form on this page. We reply with your delivered total, usually within one business day, and schedule delivery once you approve it and payment is received.`,
      },
    ],
    relatedCategories: ['/shipping-containers-for-sale/', '/40ft-high-cube-shipping-containers-for-sale/', '/storage-containers-for-sale/', '/used-shipping-containers-for-sale/'],
    relatedGuides: ['/guides/40ft-high-cube-shipping-container/', '/guides/40-foot-shipping-container-for-sale/', '/guides/shipping-container-delivery-and-site-prep/'],
  },

  // ------------------------------------------------------------------ 21. AFFORDABLE (commercial)
  {
    slug: AFFORDABLE,
    path: `/guides/${AFFORDABLE}/`,
    category: 'buying-delivery',
    navLabel: 'Affordable Containers',
    h1: 'Affordable Shipping Containers: Best Value Prices and How to Buy',
    title: 'Affordable Shipping Containers: Best Value Buying Guide',
    metaDescription:
      'Looking for affordable shipping containers? Compare the lowest prices by size, cost per square foot, delivery by state and how to avoid a bad deal. Free quote.',
    primaryKeyword: 'affordable shipping containers',
    keywordMetrics: '720 / KD 8',
    supportingKeywords: ['cheap containers for sale', 'average price for shipping container'],
    publishedDate: '2026-12-16',
    updatedDate: '2026-12-16',
    summary: `Affordable shipping containers are not just the lowest sticker price. This guide shows the lowest prices we sell by size, the cost per square foot, what delivery adds by state, the average price you should expect to pay, and the signs of a cheap container that costs more in the end.`,
    heroImage: img(AFFORDABLE, 'hero', 'Stacks of yellow, red and blue shipping containers under a bright sky'),
    keyTakeaways: [
      `The lowest prices we sell start at ${price('20ft-used-shipping-container')} for a used 20ft and ${price('40ft-used-shipping-container')} for a used 40ft.`,
      `A 40ft costs the least per square foot of floor, while a 20ft has the lowest price to get started.`,
      `The cheapest container is the one that is sound and delivered to you for a fair total. A very low price with a hidden delivery fee is not a bargain.`,
      `Delivery is priced by state and is free to Texas. Request a free quote to see your exact delivered total.`,
    ],
    sections: [
      {
        heading: `What makes a shipping container affordable?`,
        paragraphs: [
          `When buyers search for affordable shipping containers, they want a strong steel box at a fair price, not a risky bargain. A container is affordable when three things line up: a low price for the grade you need, a delivery cost that does not double the total, and a condition that will last. The cheapest advertised price often fails on the second or third.`,
          `The easiest way to save is to buy the right grade. Used, wind and watertight containers cost the least and are enough for most storage. The [grades guide](/guides/shipping-container-grades-explained/) explains what each grade means, and the [one-trip vs used comparison](/guides/one-trip-vs-used-shipping-containers/) shows when paying more is worth it.`,
        ],
      },
      {
        heading: `Lowest prices by size: what you can buy today`,
        paragraphs: [
          `These are the lowest prices we sell, shown for the container itself before delivery and sales tax. Prices come straight from our product pages, so they match what you will see in your quote.`,
        ],
        table: {
          caption: `Lowest container prices by size`,
          headers: ['Model', 'Grade', 'Starting price'],
          rows: [
            ['[20ft used container](/products/20ft-used-shipping-container/)', 'Wind and watertight', price('20ft-used-shipping-container')],
            ['[40ft used container](/products/40ft-used-shipping-container/)', 'Wind and watertight', price('40ft-used-shipping-container')],
            ['[10ft used container](/products/10ft-used-shipping-container/)', 'Wind and watertight', price('10ft-used-shipping-container')],
            ['[20ft cargo-worthy container](/products/20ft-cargo-worthy-shipping-container/)', 'Cargo-worthy', price('20ft-cargo-worthy-shipping-container')],
            ['[40ft cargo-worthy container](/products/40ft-cargo-worthy-shipping-container/)', 'Cargo-worthy', price('40ft-cargo-worthy-shipping-container')],
          ],
        },
        image: img(AFFORDABLE, '1', `Pale steel shipping container standing alone on a dirt path beside trees`, `A used container on firm, level ground is a low-cost way to add secure storage.`),
        quoteAfter: true,
      },
      {
        heading: `Cheap containers for sale: which size costs least per square foot?`,
        paragraphs: [
          `The lowest price is not always the best value. A bigger container usually costs less for each square foot of floor you get. Using our starting prices and the floor area of each size, the numbers look like this:`,
        ],
        table: {
          caption: `Starting price per square foot of floor space`,
          headers: ['Container', 'Starting price', 'Floor area', 'Price per square foot'],
          rows: [
            ['10ft used', price('10ft-used-shipping-container'), '80 sq ft', perSqFt('10ft-used-shipping-container', 80)],
            ['20ft used', price('20ft-used-shipping-container'), '160 sq ft', perSqFt('20ft-used-shipping-container', 160)],
            ['40ft used', price('40ft-used-shipping-container'), '320 sq ft', perSqFt('40ft-used-shipping-container', 320)],
          ],
        },
      },
      {
        heading: `Average price for a shipping container: our range`,
        paragraphs: [
          `If you want the average price for a shipping container, think in ranges rather than a single number. Our used containers start at ${price('20ft-used-shipping-container')} to ${price('40ft-used-shipping-container')}, cargo-worthy containers start at ${price('20ft-cargo-worthy-shipping-container')} to ${price('40ft-cargo-worthy-shipping-container')}, and one-trip containers start at ${price('20ft-one-trip-shipping-container')} for a 20ft. The [shipping container cost guide](/guides/shipping-container-cost/) explains every factor that moves a price.`,
        ],
      },
      {
        heading: `What delivery adds to an affordable container`,
        paragraphs: [
          `Delivery can change which container is cheapest for you. Boxes travel from our Houston, TX yard by truck, and the delivery price depends on your state. It is free to Texas addresses. These are examples of the delivery price per container, followed by what the lowest-priced containers cost delivered:`,
        ],
        table: {
          caption: `Example delivery prices per container`,
          headers: ['Delivery state', 'Delivery price'],
          rows: ['TX', 'OK', 'GA', 'IL', 'NY', 'CA'].map((c) => [US_STATES[c], delivery(c)]),
        },
      },
      {
        heading: `Delivered total for the lowest-priced containers`,
        paragraphs: [`Here is what the two lowest-priced sizes cost delivered, before sales tax. The total is the container price plus the delivery price for the state shown:`],
        table: {
          caption: `Container plus delivery, before sales tax`,
          headers: ['Container', 'Delivered to', 'Price', 'Delivery', 'Total'],
          rows: [
            ...['TX', 'GA', 'CA'].map((c) => ['Used 20ft', US_STATES[c], price('20ft-used-shipping-container'), delivery(c), usd(unit('20ft-used-shipping-container') + DELIVERY_RATES[c])]),
            ...['TX', 'GA', 'CA'].map((c) => ['Used 40ft', US_STATES[c], price('40ft-used-shipping-container'), delivery(c), usd(unit('40ft-used-shipping-container') + DELIVERY_RATES[c])]),
          ],
        },
        quoteAfter: true,
      },
      {
        heading: `How to avoid a cheap container that costs more`,
        paragraphs: [`A very low price can hide problems. Watch for these:`],
        bulletPoints: [
          `**No photos of the exact unit.** If the seller will not show you the container you are buying, walk away.`,
          `**Delivery not in the price.** Always compare the delivered total, not the box price.`,
          `**Rust-through, holes or a soft floor.** Surface rust is normal, but rust that has eaten through the steel is not. The [used container checklist](/guides/buying-a-used-shipping-container-checklist/) covers every check.`,
          `**No warranty or inspection right.** Ours include a delivery inspection right and a structural weather-tightness warranty, set out on the [shipping and returns page](/shipping-returns/).`,
        ],
        image: img(AFFORDABLE, '2', `Worker carrying a hay bale out of an open shipping container used as farm storage`, `A sound used container works hard as farm or yard storage. Check the walls, floor and roof before you pay.`),
      },
      {
        heading: `How to buy an affordable container online`,
        paragraphs: [`You can buy from our site without a phone call:`],
        bulletPoints: [
          `**Pick your container** from the tables above or browse [used shipping containers for sale](/used-shipping-containers-for-sale/).`,
          `**Request your free quote** with the button on this page or on the product page. Tell us your delivery ZIP code and how many you need.`,
          `**We reply with your delivered total,** usually within one business day: the container price, the delivery cost for your ZIP code and sales tax.`,
          `**Approve the quote and pay** by bank wire / ACH, Zelle or cryptocurrency. We schedule delivery as soon as payment is received.`,
        ],
      },
      {
        heading: `More ways to save`,
        paragraphs: [
          `Prepare your site before delivery so the truck can unload first time, using the [delivery and site prep guide](/guides/shipping-container-delivery-and-site-prep/). Choose the size you need now and avoid paying for space you will not use. To work out your exact delivered total, read [how much a shipping container costs to buy](/guides/how-much-is-a-shipping-container-to-buy/), or see our [second hand container guide](/guides/second-hand-shipping-containers-for-sale/) for what to expect from a used box.`,
          `Prices do not include sales tax, which is calculated from your delivery ZIP code and added to the payment details we email you. If you would rather talk it through first, request a free quote and our sales team will reply from our sales address, usually within one business day. Browse every size in [shipping containers for sale](/shipping-containers-for-sale/).`,
        ],
      },
    ],
    featuredProducts: ['20ft-used-shipping-container', '40ft-used-shipping-container', '10ft-used-shipping-container', '20ft-cargo-worthy-shipping-container'],
    leadModel: 'used shipping container',
    faqs: [
      {
        question: `What are the cheapest shipping containers?`,
        answer: `Used, wind and watertight containers are the cheapest. We sell a used 20ft from ${price('20ft-used-shipping-container')}, a used 40ft from ${price('40ft-used-shipping-container')} and a used 10ft from ${price('10ft-used-shipping-container')}. Delivery and sales tax are added.`,
      },
      {
        question: `What is the average price for a shipping container?`,
        answer: `It depends on size and grade. Our used containers start at ${price('20ft-used-shipping-container')} to ${price('40ft-used-shipping-container')}, cargo-worthy at ${price('20ft-cargo-worthy-shipping-container')} to ${price('40ft-cargo-worthy-shipping-container')}, and a one-trip 20ft at ${price('20ft-one-trip-shipping-container')}.`,
      },
      {
        question: `Is a cheap used container a good buy?`,
        answer: `Yes, if it is wind and watertight and you can inspect the exact unit. Surface rust and dents are cosmetic. Avoid holes, a soft floor and doors that will not lock.`,
      },
      {
        question: `Which container size is the best value?`,
        answer: `A 40ft costs less per square foot of floor than a 20ft, but a 20ft has the lowest starting price and is easier to deliver. Choose the size you will actually use.`,
      },
      {
        question: `Can I buy an affordable container online?`,
        answer: `Yes. Request a free quote on the product page or with the quote form on this page. We reply with your delivered total, usually within one business day, and schedule delivery once you approve it and payment is received.`,
      },
    ],
    relatedCategories: ['/used-shipping-containers-for-sale/', '/20ft-shipping-containers-for-sale/', '/40ft-shipping-containers-for-sale/', '/shipping-containers-for-sale/'],
    relatedGuides: ['/guides/how-much-is-a-shipping-container-to-buy/', '/guides/shipping-container-cost/', '/guides/second-hand-shipping-containers-for-sale/', '/guides/sea-containers-for-sale/'],
  },
];
