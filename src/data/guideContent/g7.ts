import { GuidePageData } from '../../types/seo';
import { DELIVERY_RATES, US_STATES } from '../deliveryRates';
import { PRODUCT_BY_SLUG } from '../products';
import { img, price } from './helpers';

const SECOND_HAND = 'second-hand-shipping-containers-for-sale';
const BUY_COST = 'how-much-is-a-shipping-container-to-buy';
const usd = (n: number) => `$${n.toLocaleString('en-US')}`;
const delivery = (code: string) => (DELIVERY_RATES[code] === 0 ? 'Free' : usd(DELIVERY_RATES[code]));
const unit = (slug: string) => {
  const p = PRODUCT_BY_SLUG[slug];
  if (!p) throw new Error(`g7 unit(): unknown product slug "${slug}"`);
  return p.priceFrom;
};
/** One worked row: container price + delivery to a state = total before sales tax. */
const totalRow = (label: string, slug: string, code: string) => [label, US_STATES[code], usd(unit(slug)), delivery(code), usd(unit(slug) + DELIVERY_RATES[code])];

export const GUIDES_GROUP_7: GuidePageData[] = [
  // ------------------------------------------------------------------ 16. SECOND HAND FOR SALE (transactional)
  {
    slug: SECOND_HAND,
    path: `/guides/${SECOND_HAND}/`,
    category: 'buying-delivery',
    navLabel: 'Second Hand Containers for Sale',
    h1: 'Second Hand Shipping Container for Sale: Prices, Condition and How to Buy',
    title: 'Second Hand Shipping Container for Sale: Prices & Free Quote',
    metaDescription:
      'Buying a second hand shipping container for sale? See used 20ft and 40ft prices, what condition to expect, delivery cost by state and how to get a free quote.',
    primaryKeyword: 'second hand shipping container for sale',
    keywordMetrics: '6,600 / KD 17',
    supportingKeywords: ['used containers for sale', 'used 20ft container'],
    publishedDate: '2026-12-13',
    updatedDate: '2026-12-13',
    summary: `A second hand shipping container for sale is the lowest-cost way to get a steel, lockable, weatherproof box on your land. This guide shows what second hand containers cost today by size, what condition to expect and what to reject, what delivery adds by state, and how to get a free quote.`,
    heroImage: img(SECOND_HAND, 'hero', 'Rows of weathered steel shipping containers with closed doors stacked at a depot'),
    keyTakeaways: [
      `A second hand (used) shipping container is a wind and watertight steel box that has already done its sea voyages. It is the cheapest grade and the best value for storage.`,
      `A used 20ft container starts at ${price('20ft-used-shipping-container')}, a used 40ft at ${price('40ft-used-shipping-container')} and a used 40ft high cube at ${price('40ft-high-cube-used-shipping-container')}.`,
      `Dents, faded paint and surface rust are normal. Holes, a rotten floor, a bent frame and doors that will not seal are not.`,
      `Delivery is priced by state and is free to Texas. Request a free delivered quote with your ZIP code and we reply with your exact total.`,
    ],
    sections: [
      {
        heading: `What is a second hand shipping container?`,
        paragraphs: [
          `When buyers search for a second hand shipping container for sale they usually mean a used container: a steel box built to carry cargo by sea that has finished its working life and now sells as storage. Used containers are strong, secure and sold in huge numbers, which is why they cost far less than a new building or a portable shed of the same size.`,
          `Not every used container is the same, though. The grade tells you how good the box is, and the grade sets the price. The next section lists current prices, and the [grades guide](/guides/shipping-container-grades-explained/) explains each label in detail. If you are unsure whether to buy used or new, read the [one-trip vs used comparison](/guides/one-trip-vs-used-shipping-containers/).`,
        ],
      },
      {
        heading: `Second hand shipping container prices: current starting prices`,
        paragraphs: [
          `These are the current starting prices for the second hand and cargo-worthy containers we sell. They are the price of the container itself, before delivery and sales tax. For a full breakdown of what shapes a price, see the [shipping container cost guide](/guides/shipping-container-cost/), or work out your delivered total with [how much a shipping container costs to buy](/guides/how-much-is-a-shipping-container-to-buy/).`,
        ],
        table: {
          caption: `Second hand container starting prices`,
          headers: ['Model', 'Grade', 'Starting price'],
          rows: [
            ['[10ft used container](/products/10ft-used-shipping-container/)', 'Wind and watertight', price('10ft-used-shipping-container')],
            ['[20ft used container](/products/20ft-used-shipping-container/)', 'Wind and watertight', price('20ft-used-shipping-container')],
            ['[20ft cargo-worthy container](/products/20ft-cargo-worthy-shipping-container/)', 'Cargo-worthy', price('20ft-cargo-worthy-shipping-container')],
            ['[40ft used container](/products/40ft-used-shipping-container/)', 'Wind and watertight', price('40ft-used-shipping-container')],
            ['[40ft cargo-worthy container](/products/40ft-cargo-worthy-shipping-container/)', 'Cargo-worthy', price('40ft-cargo-worthy-shipping-container')],
            ['[40ft high cube used container](/products/40ft-high-cube-used-shipping-container/)', 'Used, extra height', price('40ft-high-cube-used-shipping-container')],
          ],
        },
        quoteAfter: true,
      },
      {
        heading: `Used 20ft container: the most popular second hand size`,
        paragraphs: [
          `A used 20ft container is the size most buyers pick. It is 20 feet long and 8 feet wide, fits on a standard tilt-bed truck and needs only a small level pad. It holds about 1,172 cubic feet, enough for tools, stock, furniture or a small workshop. Our [used 20ft container](/products/20ft-used-shipping-container/) is the lowest-priced way to start, and the [20 foot container guide](/guides/20-foot-shipping-container-for-sale/) covers the size in full.`,
          `If you need more room, a used 40ft doubles the floor for much less than twice the price. See the [40ft container guide](/guides/40-foot-shipping-container-for-sale/) to compare standard and high cube.`,
        ],
      },
      {
        heading: `What condition to expect from a used container`,
        paragraphs: [
          `A second hand container has lived outdoors, so it will show its age. That is normal and does not affect what it is for. Here is what is fine and what is not:`,
        ],
        bulletPoints: [
          `**Normal:** dents in the corrugated panels, faded or scuffed paint, surface rust and old stencils or marks.`,
          `**Check carefully:** rust on the floor or roof, stiff door hinges and handles, and worn door seals.`,
          `**Reject:** holes you can see light through, a soft or rotten floor, a bent corner post or frame, and doors that will not close and lock.`,
        ],
        image: img(SECOND_HAND, '1', `Close-up of a teal steel container wall with peeling paint and surface rust`, `Surface rust and peeling paint are cosmetic. Rust that has eaten through the steel is not.`),
      },
      {
        heading: `How to inspect a second hand shipping container`,
        paragraphs: [
          `Always confirm the condition of the exact container you are buying. Ask for recent photos of that unit, not a stock picture. Look inside with the doors closed and check for daylight at the seams. Press on the floor, check the roof for pooling and rust, and make sure the doors open, close and lock properly. The [used container checklist](/guides/buying-a-used-shipping-container-checklist/) walks through every check in order.`,
          `Our containers come with a delivery inspection right and a structural weather-tightness warranty, set out on the [shipping and returns page](/shipping-returns/).`,
        ],
        image: img(SECOND_HAND, '2', `Padlock on the locking bar of a yellow steel container door`, `Check that the doors close fully and the locking bars turn freely before you accept delivery.`),
      },
      {
        heading: `How much does delivery add to a used container?`,
        paragraphs: [
          `A used container is delivered on a tilt-bed truck from our Houston, TX yard, and the price depends on your state. Delivery is free to Texas addresses. These are examples of the delivery price per container:`,
        ],
        table: {
          caption: `Example delivery prices per container`,
          headers: ['Delivery state', 'Delivery price'],
          rows: ['TX', 'OK', 'GA', 'IL', 'NY', 'CA'].map((c) => [US_STATES[c], delivery(c)]),
        },
      },
      {
        heading: `How to buy a second hand container with a free quote`,
        paragraphs: [`You can buy a used container from our site without a phone call. The steps are short:`],
        bulletPoints: [
          `**Pick your container** from the table above or from our [used shipping containers for sale](/used-shipping-containers-for-sale/) page.`,
          `**Request your free quote** with the button on this page or on the product page. Tell us your delivery ZIP code and how many you need.`,
          `**We reply with your delivered total,** usually within one business day: the container price, the delivery cost for your ZIP code and sales tax.`,
          `**Approve the quote and pay** by bank wire / ACH, Zelle or cryptocurrency. We schedule delivery as soon as payment is received.`,
        ],
        quoteAfter: true,
      },
      {
        heading: `Is your site ready for delivery?`,
        paragraphs: [
          `The truck needs a clear route and the container needs firm, level, well-drained ground. Before delivery day, check the driveway width, overhead branches and wires, and the space to tilt and slide the box off. The [delivery and site prep guide](/guides/shipping-container-delivery-and-site-prep/) has the full checklist, including how to level a container.`,
        ],
      },
      {
        heading: `What do buyers use used containers for?`,
        paragraphs: [`Most second hand containers become one of these:`],
        bulletPoints: [
          `**Secure storage** for tools, equipment, stock or household goods. See our [storage containers for sale](/storage-containers-for-sale/).`,
          `**A workshop or shed** on a farm, yard or job site.`,
          `**A base for a build:** many cabins and homes start from a used or one-trip box. Explore [container homes for sale](/shipping-container-homes-for-sale/).`,
        ],
      },
      {
        heading: `Sales tax, payment and what happens next`,
        paragraphs: [
          `Prices on the site do not include sales tax. Tax is calculated from your delivery ZIP code and added to the payment details we email you. The full policy is on the [shipping and returns page](/shipping-returns/). If you would rather talk it through first, request a free quote and our sales team will reply from our sales address, usually within one business day.`,
          `Browse the full range of [shipping containers for sale](/shipping-containers-for-sale/) if you also need a new or one-trip container.`,
        ],
      },
    ],
    featuredProducts: ['20ft-used-shipping-container', '40ft-used-shipping-container', '20ft-cargo-worthy-shipping-container', '40ft-high-cube-used-shipping-container'],
    leadModel: 'used shipping container',
    faqs: [
      {
        question: `How much is a second hand shipping container?`,
        answer: `A second hand shipping container starts at ${price('20ft-used-shipping-container')} for a used 20ft and ${price('40ft-used-shipping-container')} for a used 40ft. A used 40ft high cube starts at ${price('40ft-high-cube-used-shipping-container')}. Delivery is extra and priced by state.`,
      },
      {
        question: `Is a used shipping container safe to buy?`,
        answer: `Yes, if you check the exact unit. Look for daylight at the seams, a firm floor, a straight frame and doors that close and lock. Surface rust and dents are cosmetic. We allow a delivery inspection and back the weather-tightness of every container.`,
      },
      {
        question: `What does wind and watertight mean?`,
        answer: `It means the container keeps out wind and rain. It may have dents and surface rust but no holes or leaks, which is all most storage buyers need.`,
      },
      {
        question: `Can I buy a used 20ft container online?`,
        answer: `Yes. Request a free quote on the product page or with the quote form on this page. We reply with your delivered total, usually within one business day, and schedule delivery once you approve it and payment is received.`,
      },
      {
        question: `Should I buy used or one-trip?`,
        answer: `Buy used for storage on your own land, where price matters most. Choose one-trip if the box will become an office, workshop or home, where a cleaner finish helps.`,
      },
    ],
    relatedCategories: ['/used-shipping-containers-for-sale/', '/20ft-shipping-containers-for-sale/', '/40ft-shipping-containers-for-sale/', '/shipping-containers-for-sale/'],
    relatedGuides: ['/guides/buying-a-used-shipping-container-checklist/', '/guides/shipping-container-grades-explained/', '/guides/used-shipping-containers-for-sale-near-me/'],
  },

  // ------------------------------------------------------------------ 17. HOW MUCH TO BUY (commercial)
  {
    slug: BUY_COST,
    path: `/guides/${BUY_COST}/`,
    category: 'buying-delivery',
    navLabel: 'How Much to Buy a Container',
    h1: 'How Much Is a Shipping Container to Buy? Prices, Delivery and Total Cost',
    title: 'How Much Is a Shipping Container to Buy? Real Prices',
    metaDescription:
      'How much is a shipping container to buy? See real prices by size and grade, what delivery adds by state, sales tax and the total you pay. Get a free quote.',
    primaryKeyword: 'how much is a shipping container to buy',
    keywordMetrics: '880 / KD 0',
    supportingKeywords: ['how much to buy a shipping container', 'how much does it cost to buy a shipping container'],
    publishedDate: '2026-12-13',
    updatedDate: '2026-12-13',
    summary: `How much is a shipping container to buy once it is on your land? This guide adds up the real total: the container price by size and grade, what delivery costs in your state, sales tax and the site costs people forget, with worked examples so you can budget before you ask for a quote.`,
    heroImage: img(BUY_COST, 'hero', 'Tall stacks of red, blue and grey shipping containers seen from below against a blue sky'),
    keyTakeaways: [
      `Container prices start at ${price('20ft-used-shipping-container')} for a used 20ft and ${price('40ft-used-shipping-container')} for a used 40ft. One-trip containers cost more: ${price('20ft-one-trip-shipping-container')} for a 20ft.`,
      `The price you pay is container plus delivery plus sales tax. Delivery is priced by state and is free to Texas.`,
      `Size and grade move the price the most. A used box costs the least, a cargo-worthy box costs more, and a one-trip box costs the most.`,
      `Request a free delivered quote to see your exact total for your ZIP code.`,
    ],
    sections: [
      {
        heading: `How much is a shipping container to buy?`,
        paragraphs: [
          `If you are asking how much a shipping container costs to buy, the short answer is that the container itself starts at ${price('20ft-used-shipping-container')} for a used 20ft and ${price('40ft-used-shipping-container')} for a used 40ft, with new one-trip boxes priced higher. The number that matters, though, is the total delivered to your address. That is the container price, plus delivery, plus sales tax.`,
          `The rest of this guide takes each part in turn and ends with worked examples. If you only want a price for your ZIP code, use the quote button and we will send a delivered total, usually within one business day.`,
        ],
      },
      {
        heading: `Container prices by size and grade`,
        paragraphs: [
          `Size and grade decide the price of the box. Grade is the condition: wind and watertight (used) is the cheapest, cargo-worthy costs more, and one-trip (new) costs the most. These are our current starting prices:`,
        ],
        table: {
          caption: `Shipping container starting prices`,
          headers: ['Model', 'Grade', 'Starting price'],
          rows: [
            ['[20ft used container](/products/20ft-used-shipping-container/)', 'Wind and watertight', price('20ft-used-shipping-container')],
            ['[20ft cargo-worthy container](/products/20ft-cargo-worthy-shipping-container/)', 'Cargo-worthy', price('20ft-cargo-worthy-shipping-container')],
            ['[20ft one-trip container](/products/20ft-one-trip-shipping-container/)', 'One-trip (new)', price('20ft-one-trip-shipping-container')],
            ['[40ft used container](/products/40ft-used-shipping-container/)', 'Wind and watertight', price('40ft-used-shipping-container')],
            ['[40ft one-trip container](/products/40ft-one-trip-shipping-container/)', 'One-trip (new)', price('40ft-one-trip-shipping-container')],
            ['[40ft high cube used container](/products/40ft-high-cube-used-shipping-container/)', 'Used, extra height', price('40ft-high-cube-used-shipping-container')],
          ],
        },
        image: img(BUY_COST, '1', `Yellow, white and maroon shipping containers stacked in rows at a depot`, `The same container size can have very different prices depending on its grade and condition.`),
        quoteAfter: true,
      },
      {
        heading: `What changes the price of a container`,
        paragraphs: [`Three things move the price more than anything else:`],
        bulletPoints: [
          `**Size.** A 40ft costs more than a 20ft, but less per square foot. A high cube adds a little for the extra foot of height. See the [container size guide](/guides/shipping-container-sizes/).`,
          `**Grade.** Used is the cheapest. Cargo-worthy has passed a structural survey. One-trip is nearly new. The [grades guide](/guides/shipping-container-grades-explained/) explains each.`,
          `**Where it is going.** The same container costs more to deliver to California than to Texas, so your state changes the total even when the box price is the same.`,
        ],
      },
      {
        heading: `How much does delivery add?`,
        paragraphs: [
          `Delivery is the biggest cost after the container. Boxes travel on a tilt-bed truck from our Houston, TX yard, and the delivery price depends on your state. It is free to Texas addresses. These are examples of the delivery price per container:`,
        ],
        table: {
          caption: `Example delivery prices per container`,
          headers: ['Delivery state', 'Delivery price'],
          rows: ['TX', 'OK', 'GA', 'IL', 'NY', 'CA'].map((c) => [US_STATES[c], delivery(c)]),
        },
        image: img(BUY_COST, '2', `Semi truck with a flatbed trailer driving on a road beside a forest`, `Containers are delivered on a flatbed or tilt-bed truck, so your delivery price depends on distance and state.`),
      },
      {
        heading: `Total cost examples: container plus delivery`,
        paragraphs: [
          `Here is what a few real orders add up to. Each total is the container starting price plus the delivery price for the state shown, before sales tax:`,
        ],
        table: {
          caption: `Total before sales tax, container plus delivery`,
          headers: ['Container', 'Delivered to', 'Price', 'Delivery', 'Total'],
          rows: [
            totalRow('Used 20ft', '20ft-used-shipping-container', 'TX'),
            totalRow('Used 20ft', '20ft-used-shipping-container', 'GA'),
            totalRow('Used 40ft', '40ft-used-shipping-container', 'IL'),
            totalRow('One-trip 20ft', '20ft-one-trip-shipping-container', 'CA'),
          ],
        },
        quoteAfter: true,
      },
      {
        heading: `Sales tax and costs people forget`,
        paragraphs: [
          `Prices on the site do not include sales tax. Tax is calculated from your delivery ZIP code and added to the payment details we email you. See the [shipping and returns page](/shipping-returns/) for the full policy.`,
          `Also budget for your own site. A level base, such as gravel or concrete blocks, keeps the container dry and the doors working, and some towns need a permit. Read the [site prep guide](/guides/shipping-container-delivery-and-site-prep/) and the [permits by state guide](/guides/shipping-container-permits-by-state/) before delivery day.`,
        ],
      },
      {
        heading: `How to save money when you buy a container`,
        paragraphs: [`You can lower the total without lowering the quality:`],
        bulletPoints: [
          `**Choose the right grade.** If the box will sit on your land as storage, a used container is enough. See [used shipping containers for sale](/used-shipping-containers-for-sale/).`,
          `**Match the size to the need.** A 20ft is cheaper to buy and to deliver. Compare with the [20 foot container guide](/guides/20-foot-shipping-container-for-sale/) and the [40 foot guide](/guides/40-foot-shipping-container-for-sale/).`,
          `**Buy for your state.** Delivery is free to Texas and lower for nearby states, so check your total first.`,
          `**Prepare the site.** Clear access and a level pad avoid a second delivery attempt.`,
        ],
      },
      {
        heading: `How to buy a container online`,
        paragraphs: [`You can buy from our site without a phone call:`],
        bulletPoints: [
          `**Pick your container** from the table above or browse [shipping containers for sale](/shipping-containers-for-sale/).`,
          `**Request your free quote** with the button on this page or on the product page. Tell us your delivery ZIP code and how many you need.`,
          `**We reply with your delivered total,** usually within one business day: the container price, the delivery cost for your ZIP code and sales tax.`,
          `**Approve the quote and pay** by bank wire / ACH, Zelle or cryptocurrency. We schedule delivery as soon as payment is received.`,
        ],
      },
      {
        heading: `What happens if the price changes?`,
        paragraphs: [
          `The price shown on the product page is the starting price for the container. When you request a quote, we confirm the container, delivery and total in writing so you can compare it with other offers. Our containers include a delivery inspection right and a structural weather-tightness warranty, both set out on the [shipping and returns page](/shipping-returns/).`,
        ],
      },
    ],
    featuredProducts: ['20ft-used-shipping-container', '40ft-used-shipping-container', '20ft-one-trip-shipping-container', '40ft-high-cube-used-shipping-container'],
    leadModel: 'shipping container',
    faqs: [
      {
        question: `How much is a shipping container to buy?`,
        answer: `A used 20ft shipping container starts at ${price('20ft-used-shipping-container')} and a used 40ft at ${price('40ft-used-shipping-container')}. A one-trip 20ft starts at ${price('20ft-one-trip-shipping-container')}. Delivery and sales tax are added.`,
      },
      {
        question: `How much does it cost to buy a shipping container delivered?`,
        answer: `Add the delivery price for your state to the container price. For example, a used 20ft delivered to Georgia is ${usd(unit('20ft-used-shipping-container') + DELIVERY_RATES.GA)} before sales tax, and delivery is free to Texas.`,
      },
      {
        question: `Why do shipping container prices vary?`,
        answer: `Size, grade and delivery distance set the price. A used box costs the least, a cargo-worthy box more, and a one-trip box the most. Delivery to a far state adds more than delivery to a near one.`,
      },
      {
        question: `Is sales tax included in the price?`,
        answer: `No. Sales tax is calculated from your delivery ZIP code and added to the payment details we email you before you pay.`,
      },
      {
        question: `How can I get an exact price for my address?`,
        answer: `Request a free quote with your ZIP code and container size. Our sales team replies with the container, delivery and total, usually within one business day.`,
      },
    ],
    relatedCategories: ['/shipping-containers-for-sale/', '/used-shipping-containers-for-sale/', '/new-shipping-containers-for-sale/', '/20ft-shipping-containers-for-sale/'],
    relatedGuides: ['/guides/shipping-container-cost/', '/guides/second-hand-shipping-containers-for-sale/', '/guides/affordable-shipping-containers/'],
  },
];
