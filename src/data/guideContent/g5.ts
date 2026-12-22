import { GuidePageData } from '../../types/seo';
import { DELIVERY_RATES, US_STATES } from '../deliveryRates';
import { SIZES } from '../sizes';
import { img, price } from './helpers';

const TWENTY = '20-foot-shipping-container-for-sale';
const delivery = (code: string) => (DELIVERY_RATES[code] === 0 ? 'Free' : `$${DELIVERY_RATES[code].toLocaleString('en-US')}`);

export const GUIDES_GROUP_5: GuidePageData[] = [
  // ------------------------------------------------------------------ 14. 20 FOOT FOR SALE
  {
    slug: TWENTY,
    path: `/guides/${TWENTY}/`,
    category: 'buying-delivery',
    navLabel: '20 Foot Container for Sale',
    h1: '20 Foot Shipping Container for Sale: Prices, Grades and How to Buy',
    title: '20 Foot Shipping Container for Sale: Prices & Free Quote',
    metaDescription:
      'Buying a 20 foot shipping container for sale? See current prices by grade, delivery cost by state, what to check and how to get a free quote.',
    primaryKeyword: '20 foot shipping container for sale',
    keywordMetrics: '4,400 / KD 1',
    supportingKeywords: ['20ft shipping container for sale', '20 ft container'],
    publishedDate: '2026-12-09',
    updatedDate: '2026-12-09',
    summary: `A 20 foot shipping container for sale is the most popular size for storage, workshops and conversions. This guide shows what a 20ft container is, what each grade costs today, what delivery adds to the price by state, what to check before you pay, and how to get a free quote.`,
    heroImage: img(TWENTY, 'hero', 'Orange and red steel shipping containers with corrugated sides against a clear blue sky'),
    keyTakeaways: [
      `A 20ft container is 20 feet long and 8 feet wide, with about 1,172 cubic feet inside. It is the size most buyers choose for storage, a workshop or a conversion.`,
      `The grade sets the price: wind and watertight starts at ${price('20ft-used-shipping-container')}, cargo-worthy at ${price('20ft-cargo-worthy-shipping-container')} and one-trip at ${price('20ft-one-trip-shipping-container')}.`,
      `The container price is only part of the cost. Delivery is priced by state, and it is free to Texas addresses.`,
      `Request a free delivered quote with your ZIP code and we reply with your exact total.`,
    ],
    sections: [
      {
        heading: `20 foot shipping container for sale: what you are buying`,
        paragraphs: [
          `When people search for a 20 foot shipping container for sale they usually want a strong, lockable steel box they can put on their own land. The 20ft container is the most common size in the world, which is why it is easy to find, easy to deliver and easy to resell. It fits on a standard tilt-bed truck and needs a level area only slightly bigger than a large parking space.`,
          `Every 20ft container for sale in the US follows the same ISO dimensions, so the numbers below apply whether you choose a used, cargo-worthy or one-trip unit. The only differences between grades are condition and price, which the next sections explain. If you are still deciding between sizes, the [container size guide](/guides/shipping-container-sizes/) compares all of them.`,
        ],
        table: {
          caption: `Standard 20ft shipping container dimensions`,
          headers: ['Measure', '20ft standard'],
          rows: [
            ['Outside length × width × height', SIZES['20'].extDimensions],
            ['Inside length × width × height', SIZES['20'].intDimensions],
            ['Door opening (width × height)', SIZES['20'].doorOpening],
            ['Inside volume', SIZES['20'].cubicVolume],
            ['Empty weight', SIZES['20'].tareWeight],
            ['Maximum payload', SIZES['20'].maxPayload],
          ],
        },
      },
      {
        heading: `Which grade of 20ft container should you buy?`,
        paragraphs: [
          `The grade is the biggest decision after size. A 20ft container comes in three grades you will see for sale, and the right one depends on the job:`,
        ],
        bulletPoints: [
          `**Wind and watertight (used):** keeps out wind and rain and is the best value for storage on your own land. Expect dents and surface rust. See current [used shipping containers for sale](/used-shipping-containers-for-sale/).`,
          `**Cargo-worthy:** has passed a structural survey for sea or rail transport. Choose it if the box may be lifted, shipped or moved again.`,
          `**One-trip (new):** carried one load and looks almost new. It is the usual choice for offices, workshops and homes. Browse [new shipping containers for sale](/new-shipping-containers-for-sale/).`,
        ],
        image: img(TWENTY, '1', `Closed container doors in white and blue showing the data plate with maximum gross weight, tare and payload`, `The door plate lists the weights and capacity of the container. Check it before you buy.`),
        quoteAfter: true,
      },
      {
        heading: `20ft shipping container for sale: current starting prices`,
        paragraphs: [
          `These are the current starting prices for the 20ft containers we sell. They are the price of the container itself. Delivery is priced separately by state, as the next section shows. For how a full container price is built, see the [shipping container cost guide](/guides/shipping-container-cost/).`,
        ],
        table: {
          caption: `20ft container starting prices`,
          headers: ['Model', 'Grade', 'Starting price'],
          rows: [
            ['[20ft used container](/products/20ft-used-shipping-container/)', 'Wind and watertight', price('20ft-used-shipping-container')],
            ['[20ft cargo-worthy container](/products/20ft-cargo-worthy-shipping-container/)', 'Cargo-worthy', price('20ft-cargo-worthy-shipping-container')],
            ['[20ft one-trip container](/products/20ft-one-trip-shipping-container/)', 'One-trip (new)', price('20ft-one-trip-shipping-container')],
            ['[20ft high cube container](/products/20ft-high-cube-shipping-container/)', 'New, extra height', price('20ft-high-cube-shipping-container')],
            ['[20ft storage container](/products/20ft-storage-container/)', 'Storage ready', price('20ft-storage-container')],
          ],
        },
      },
      {
        heading: `How much does delivery add to a 20 ft container?`,
        paragraphs: [
          `A 20 ft container is delivered on a tilt-bed truck from our Houston, TX yard, and the delivery price depends on your state. Delivery is free to Texas addresses. These are examples of the delivery price per container:`,
        ],
        table: {
          caption: `Example delivery prices per container`,
          headers: ['Delivery state', 'Delivery price'],
          rows: ['TX', 'OK', 'GA', 'IL', 'NY', 'CA'].map((c) => [US_STATES[c], delivery(c)]),
        },
        image: img(TWENTY, '2', `White semi truck carrying a shipping container on a highway seen from the car behind`, `Containers travel by truck, so clear access to your site matters as much as the price.`),
      },
      {
        heading: `Is your site ready for a 20ft container?`,
        paragraphs: [
          `The truck needs room to reach the spot, and the container needs firm, level ground. Before delivery day, walk the route and the pad and check three things: the driveway is wide enough and free of low branches or wires, the ground is level and well drained, and there is space for the truck to tilt and slide the box off. The [delivery and site prep guide](/guides/shipping-container-delivery-and-site-prep/) has the full checklist, including what size area a 20ft needs.`,
        ],
      },
      {
        heading: `How to buy a 20ft container with a free quote`,
        paragraphs: [`You can buy a 20 foot shipping container from our site without a phone call. The steps are short:`],
        bulletPoints: [
          `**Pick your container** from the table above or from our [20ft shipping containers for sale](/20ft-shipping-containers-for-sale/) page.`,
          `**Request your free quote** with the button on this page or on the product page. Tell us your delivery ZIP code and how many you need.`,
          `**We reply with your delivered total,** usually within one business day: the container price, the delivery cost for your ZIP code and sales tax.`,
          `**Approve the quote and pay** by bank wire / ACH, Zelle or cryptocurrency. We schedule delivery as soon as payment is received.`,
        ],
        quoteAfter: true,
      },
      {
        heading: `What to check before you pay for a 20ft container`,
        paragraphs: [
          `Whichever 20ft container for sale you choose, confirm the grade, the size and the condition in writing before you pay. Ask for photos of the exact unit, look at the floor and the roof, and read the door plate. The [used container checklist](/guides/buying-a-used-shipping-container-checklist/) walks through every check, and the [grades guide](/guides/shipping-container-grades-explained/) explains what each label means. If you are weighing a used box against a new one, the [one-trip vs used comparison](/guides/one-trip-vs-used-shipping-containers/) sets out the trade-offs.`,
          `Our containers also come with a delivery inspection right and a structural weather-tightness warranty, set out on the [shipping and returns page](/shipping-returns/).`,
        ],
      },
      {
        heading: `What can you use a 20 ft container for?`,
        paragraphs: [`A 20 ft container is flexible. The most common uses are:`],
        bulletPoints: [
          `**Secure storage** for tools, equipment, inventory or household goods. See our [storage containers for sale](/storage-containers-for-sale/).`,
          `**A workshop or office:** a [20ft container office](/products/20ft-container-office/) gives you a ready workspace.`,
          `**A shed or garage** for a yard, farm or job site, such as the [20ft container shed](/products/20ft-container-shed/).`,
          `**A building block** for a cabin or home, which you can explore in our [container homes for sale](/shipping-container-homes-for-sale/).`,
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
    featuredProducts: ['20ft-used-shipping-container', '20ft-cargo-worthy-shipping-container', '20ft-one-trip-shipping-container', '20ft-high-cube-shipping-container'],
    leadModel: '20ft shipping container',
    faqs: [
      {
        question: `How much does a 20 foot shipping container cost?`,
        answer: `A 20 foot shipping container starts at ${price('20ft-used-shipping-container')} for a used wind and watertight unit, ${price('20ft-cargo-worthy-shipping-container')} for cargo-worthy and ${price('20ft-one-trip-shipping-container')} for one-trip. Delivery is extra and priced by state.`,
      },
      {
        question: `How much does it cost to deliver a 20ft container?`,
        answer: `Delivery is priced by state from our Houston, TX yard. It is free to Texas, ${delivery('OK')} to Oklahoma, ${delivery('GA')} to Georgia and ${delivery('CA')} to California.`,
      },
      {
        question: `What size is a 20 ft container?`,
        answer: `A standard 20 ft container is 20 feet long, 8 feet wide and 8 feet 6 inches high outside. Inside it is about 19 feet 4 inches long and holds about 1,172 cubic feet.`,
      },
      {
        question: `Can I buy a 20ft shipping container online?`,
        answer: `Yes. Request a free quote on the product page or with the quote form on this page. We reply with your delivered total, usually within one business day, and schedule delivery once you approve it and payment is received.`,
      },
      {
        question: `Which grade of 20ft container is best for storage?`,
        answer: `Wind and watertight is the best value for storage on your own land. Choose cargo-worthy if the container may be shipped or moved, and one-trip if it will be an office, workshop or home.`,
      },
    ],
    relatedCategories: ['/20ft-shipping-containers-for-sale/', '/used-shipping-containers-for-sale/', '/new-shipping-containers-for-sale/', '/shipping-containers-for-sale/'],
    relatedGuides: ['/guides/40-foot-shipping-container-for-sale/', '/guides/shipping-container-sizes/', '/guides/shipping-container-grades-explained/', '/guides/10-foot-shipping-container-for-sale/', '/guides/metal-storage-containers/', '/guides/container-office-for-sale/'],
  },
];
