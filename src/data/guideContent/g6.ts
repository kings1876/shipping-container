import { GuidePageData } from '../../types/seo';
import { DELIVERY_RATES, US_STATES } from '../deliveryRates';
import { SIZES } from '../sizes';
import { img, price } from './helpers';

const FORTY = '40-foot-shipping-container-for-sale';
const delivery = (code: string) => (DELIVERY_RATES[code] === 0 ? 'Free' : `$${DELIVERY_RATES[code].toLocaleString('en-US')}`);

export const GUIDES_GROUP_6: GuidePageData[] = [
  // ------------------------------------------------------------------ 15. 40 FOOT FOR SALE
  {
    slug: FORTY,
    path: `/guides/${FORTY}/`,
    category: 'buying-delivery',
    navLabel: '40 Foot Container for Sale',
    h1: '40ft Shipping Container for Sale: Prices, High Cube and How to Buy',
    title: '40ft Shipping Container for Sale: Prices & Free Quote',
    metaDescription:
      'Buying a 40ft shipping container for sale? See current prices for standard and high cube, delivery cost by state, what to check and how to get a free quote.',
    primaryKeyword: '40ft shipping container for sale',
    keywordMetrics: '1,900 / KD 8',
    supportingKeywords: ['40 foot shipping container for sale', '40 ft container'],
    publishedDate: '2026-12-10',
    updatedDate: '2026-12-10',
    summary: `A 40ft shipping container for sale gives you twice the floor of a 20ft for far less than twice the price. This guide compares the standard and high cube 40 foot containers, shows what each grade costs today, what delivery adds by state, what to check before you pay, and how to get a free quote.`,
    heroImage: img(FORTY, 'hero', 'Two long steel shipping container sides in brown and black against a clear teal sky'),
    keyTakeaways: [
      `A 40 foot container holds about 2,390 cubic feet, double a 20ft. A 40ft high cube is one foot taller and holds about 2,700 cubic feet.`,
      `A used 40ft starts at ${price('40ft-used-shipping-container')}, a cargo-worthy at ${price('40ft-cargo-worthy-shipping-container')} and a one-trip at ${price('40ft-one-trip-shipping-container')}. A used high cube starts at ${price('40ft-high-cube-used-shipping-container')}.`,
      `Delivery is priced by state, and it is free to Texas addresses. A 40ft needs more turning room and a longer, straighter approach than a 20ft.`,
      `Request a free delivered quote with your ZIP code and we reply with your exact total.`,
    ],
    sections: [
      {
        heading: `40ft shipping container for sale: what you are buying`,
        paragraphs: [
          `People who search for a 40ft shipping container for sale usually need room: a big storage space, a long workshop, a garage or the shell of a home. A 40 foot container is 40 feet long and 8 feet wide, so it gives you about 300 square feet of floor on a pad of roughly 40 by 10 feet. It costs much less per square foot than a 20ft, which is why it is the most common size on cargo ships and a popular choice for buyers who have the space.`,
          `Every 40 foot shipping container for sale in the US follows the same ISO footprint, so the numbers below apply to every grade. The only choice that changes the shape is standard height or high cube, covered in the next section. To compare all sizes side by side, see the [container size guide](/guides/shipping-container-sizes/).`,
        ],
        table: {
          caption: `Standard 40ft shipping container dimensions`,
          headers: ['Measure', '40ft standard', '40ft high cube'],
          rows: [
            ['Outside length × width × height', SIZES['40'].extDimensions, SIZES['40hc'].extDimensions],
            ['Inside length × width × height', SIZES['40'].intDimensions, SIZES['40hc'].intDimensions],
            ['Door opening (width × height)', SIZES['40'].doorOpening, SIZES['40hc'].doorOpening],
            ['Inside volume', SIZES['40'].cubicVolume, SIZES['40hc'].cubicVolume],
            ['Empty weight', SIZES['40'].tareWeight, SIZES['40hc'].tareWeight],
          ],
        },
      },
      {
        heading: `40 foot standard or high cube?`,
        paragraphs: [
          `A high cube is the same length and width as a standard 40ft but one foot taller, with about 310 more cubic feet inside. That extra height matters if you will stack pallets, add insulation and a ceiling, or convert the box into an office or home, because insulation and flooring eat into the headroom. For plain storage a standard 40ft is usually enough and costs a little less.`,
          `You can see the options on our [40ft shipping containers for sale](/40ft-shipping-containers-for-sale/) and [40ft high cube containers for sale](/40ft-high-cube-shipping-containers-for-sale/) pages.`,
        ],
        image: img(FORTY, '2', `Stacks of red, orange, blue and green shipping containers beside a port crane`, `Standard and high cube 40ft containers are stacked side by side at every port.`),
      },
      {
        heading: `Which grade of 40ft container should you buy?`,
        paragraphs: [`The grade decides the price, so match it to the job:`],
        bulletPoints: [
          `**Wind and watertight (used):** keeps out wind and rain and is the best value for storage on your own land. Expect dents and surface rust. See current [used shipping containers for sale](/used-shipping-containers-for-sale/).`,
          `**Cargo-worthy:** has passed a structural survey for sea or rail transport. Choose it if the box may be lifted, shipped or moved again.`,
          `**One-trip (new):** carried one load and looks almost new. It is the usual choice for offices, workshops and homes. Browse [new shipping containers for sale](/new-shipping-containers-for-sale/).`,
        ],
        quoteAfter: true,
      },
      {
        heading: `40 ft container prices: current starting prices`,
        paragraphs: [
          `These are the current starting prices for the 40 foot containers we sell. They are the price of the container itself. Delivery is priced separately by state, as the next section shows. For how a full container price is built, see the [shipping container cost guide](/guides/shipping-container-cost/).`,
        ],
        table: {
          caption: `40ft container starting prices`,
          headers: ['Model', 'Grade', 'Starting price'],
          rows: [
            ['[40ft used container](/products/40ft-used-shipping-container/)', 'Wind and watertight', price('40ft-used-shipping-container')],
            ['[40ft cargo-worthy container](/products/40ft-cargo-worthy-shipping-container/)', 'Cargo-worthy', price('40ft-cargo-worthy-shipping-container')],
            ['[40ft one-trip container](/products/40ft-one-trip-shipping-container/)', 'One-trip (new)', price('40ft-one-trip-shipping-container')],
            ['[40ft high cube used container](/products/40ft-high-cube-used-shipping-container/)', 'Used, extra height', price('40ft-high-cube-used-shipping-container')],
            ['[40ft high cube one-trip container](/products/40ft-high-cube-one-trip-shipping-container/)', 'One-trip, extra height', price('40ft-high-cube-one-trip-shipping-container')],
            ['[40ft storage container](/products/40ft-storage-container/)', 'Storage ready', price('40ft-storage-container')],
          ],
        },
      },
      {
        heading: `How much does it cost to deliver a 40ft container?`,
        paragraphs: [
          `A 40 foot container is delivered on a tilt-bed truck from our Houston, TX yard, and the delivery price depends on your state. Delivery is free to Texas addresses. These are examples of the delivery price per container:`,
        ],
        table: {
          caption: `Example delivery prices per container`,
          headers: ['Delivery state', 'Delivery price'],
          rows: ['TX', 'OK', 'GA', 'IL', 'NY', 'CA'].map((c) => [US_STATES[c], delivery(c)]),
        },
      },
      {
        heading: `Is your site ready for a 40ft container?`,
        paragraphs: [
          `A 40ft needs more room than a 20ft. The truck needs a long, straight approach and enough clear width to back in, plus space to tilt and slide the box off. Walk the route before delivery day and check the driveway width, overhead branches and wires, the turning radius and the ground at the drop point. The pad should be firm, level and well drained. The [delivery and site prep guide](/guides/shipping-container-delivery-and-site-prep/) has the full checklist. If a 40ft will not fit your access, a [20 foot container](/guides/20-foot-shipping-container-for-sale/) is the easier delivery.`,
        ],
      },
      {
        heading: `How to buy a 40ft container with a free quote`,
        paragraphs: [`You can buy a 40 foot shipping container from our site without a phone call. The steps are short:`],
        bulletPoints: [
          `**Pick your container** from the table above or from our [40ft shipping containers for sale](/40ft-shipping-containers-for-sale/) page.`,
          `**Request your free quote** with the button on this page or on the product page. Tell us your delivery ZIP code and how many you need.`,
          `**We reply with your delivered total,** usually within one business day: the container price, the delivery cost for your ZIP code and sales tax.`,
          `**Approve the quote and pay** by bank wire / ACH, Zelle or cryptocurrency. We schedule delivery as soon as payment is received.`,
        ],
        image: img(FORTY, '1', `Steel container doors held shut with a chain and padlock on the locking bars`, `Lockable steel doors make a 40ft container a secure store for tools and stock.`),
        quoteAfter: true,
      },
      {
        heading: `What to check before you pay for a 40ft container`,
        paragraphs: [
          `Whichever 40 ft container you choose, confirm the grade, the size and the condition in writing before you pay. Ask for photos of the exact unit, look at the floor and the roof, and read the door plate. The [used container checklist](/guides/buying-a-used-shipping-container-checklist/) walks through every check, and the [grades guide](/guides/shipping-container-grades-explained/) explains what each label means. If you are weighing a used box against a new one, see the [one-trip vs used comparison](/guides/one-trip-vs-used-shipping-containers/).`,
          `Our containers also come with a delivery inspection right and a structural weather-tightness warranty, set out on the [shipping and returns page](/shipping-returns/).`,
        ],
      },
      {
        heading: `What can you use a 40 ft container for?`,
        paragraphs: [`The extra length opens up uses a 20ft cannot handle:`],
        bulletPoints: [
          `**Large secure storage** for equipment, vehicles, inventory or household goods. See our [storage containers for sale](/storage-containers-for-sale/).`,
          `**A garage or workshop:** the [40ft roll-up door garage](/products/40ft-roll-up-door-garage/) gives you a ready bay.`,
          `**A pool or outdoor space:** see the [40ft container swim pool](/products/40ft-container-swim-pool/).`,
          `**A home or cabin:** a 40ft high cube is the usual starting point for a small container home. Explore our [container homes for sale](/shipping-container-homes-for-sale/).`,
        ],
      },
      {
        heading: `Sales tax, payment and what happens next`,
        paragraphs: [
          `Prices on the site do not include sales tax. Tax is calculated from your delivery ZIP code and added to the payment details we email you. The full policy is on the [shipping and returns page](/shipping-returns/). If you would rather talk it through first, request a free quote and a member of our sales team will reply from our sales address, usually within one business day.`,
          `Browse the full range of [shipping containers for sale](/shipping-containers-for-sale/) if you also need another size.`,
        ],
      },
    ],
    featuredProducts: ['40ft-used-shipping-container', '40ft-cargo-worthy-shipping-container', '40ft-one-trip-shipping-container', '40ft-high-cube-used-shipping-container'],
    leadModel: '40ft shipping container',
    faqs: [
      {
        question: `How much does a 40ft shipping container cost?`,
        answer: `A 40ft shipping container starts at ${price('40ft-used-shipping-container')} for a used wind and watertight unit, ${price('40ft-cargo-worthy-shipping-container')} for cargo-worthy and ${price('40ft-one-trip-shipping-container')} for one-trip. A used high cube starts at ${price('40ft-high-cube-used-shipping-container')}. Delivery is extra and priced by state.`,
      },
      {
        question: `How much does it cost to deliver a 40 foot container?`,
        answer: `Delivery is priced by state from our Houston, TX yard. It is free to Texas, ${delivery('OK')} to Oklahoma, ${delivery('GA')} to Georgia and ${delivery('CA')} to California.`,
      },
      {
        question: `What is the difference between a 40ft and a 40ft high cube?`,
        answer: `A high cube is one foot taller than a standard 40ft, 9 feet 6 inches outside instead of 8 feet 6 inches, and holds about 2,700 cubic feet instead of 2,390. The length and width are the same.`,
      },
      {
        question: `Can I buy a 40ft shipping container online?`,
        answer: `Yes. Request a free quote on the product page or with the quote form on this page. We reply with your delivered total, usually within one business day, and schedule delivery once you approve it and payment is received.`,
      },
      {
        question: `How much space do I need for a 40 ft container?`,
        answer: `Plan a firm, level pad of about 40 by 10 feet, plus a long straight approach and room for the truck to tilt and slide the box off. Check the access route before delivery day.`,
      },
    ],
    relatedCategories: ['/40ft-shipping-containers-for-sale/', '/40ft-high-cube-shipping-containers-for-sale/', '/used-shipping-containers-for-sale/', '/shipping-containers-for-sale/'],
    relatedGuides: ['/guides/20-foot-shipping-container-for-sale/', '/guides/shipping-container-sizes/', '/guides/shipping-container-delivery-and-site-prep/', '/guides/40ft-high-cube-shipping-container/'],
  },
];
