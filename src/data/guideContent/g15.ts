import { GuidePageData } from '../../types/seo';
import { DELIVERY_RATES, US_STATES, deliveryStates } from '../deliveryRates';
import { BUILD_DAYS } from '../../lib/leadTime';
import { SIZES } from '../sizes';
import { img, price } from './helpers';

const NEAR_ME = 'used-shipping-containers-for-sale-near-me';
const TEXAS = 'container-homes-texas';
const usd = (n: number) => `$${n.toLocaleString('en-US')}`;
const delivery = (code: string) => (DELIVERY_RATES[code] === 0 ? 'Free' : usd(DELIVERY_RATES[code]));

/** Every state we deliver to, three states per table row, cheapest delivery first. */
const stateRows = (() => {
  const codes = deliveryStates().sort((a, b) => DELIVERY_RATES[a] - DELIVERY_RATES[b] || US_STATES[a].localeCompare(US_STATES[b]));
  const rows: string[][] = [];
  for (let i = 0; i < codes.length; i += 3) {
    const row: string[] = [];
    for (const c of codes.slice(i, i + 3)) row.push(US_STATES[c], delivery(c));
    while (row.length < 6) row.push('', '');
    rows.push(row);
  }
  return rows;
})();

export const GUIDES_GROUP_15: GuidePageData[] = [
  // ------------------------------------------------------------------ 32. USED CONTAINERS NEAR ME (transactional)
  {
    slug: NEAR_ME,
    path: `/guides/${NEAR_ME}/`,
    category: 'buying-delivery',
    navLabel: 'Used Containers Near Me',
    h1: 'Used Shipping Containers for Sale Near Me: Prices and Delivery to Your Door',
    title: 'Used Shipping Containers for Sale Near Me: Delivery & Prices',
    metaDescription:
      'Looking for used shipping containers for sale near me? See prices for 10ft, 20ft and 40ft, delivery to your state from our Houston yard and get a free quote.',
    primaryKeyword: 'used shipping containers for sale near me',
    keywordMetrics: '1,000 / KD 16',
    supportingKeywords: ['20-foot shipping container for sale near me', '10 foot shipping container for sale near me'],
    publishedDate: '2026-12-25',
    updatedDate: '2026-12-25',
    summary: `Searching for used shipping containers for sale near me usually means you want a fair price and a container on your land without the hassle. We ship from our Houston, TX yard to your address. This guide shows current used prices for 10ft, 20ft and 40ft containers, the delivery price to every state we serve, what to ask any seller, and how to get a free delivered quote.`,
    heroImage: img(NEAR_ME, 'hero', 'Rows of colourful steel shipping containers stacked in a yard with a truck in front under a blue sky'),
    keyTakeaways: [
      `We are a Houston, TX yard that delivers to your address. Delivery is free to Texas and priced by state everywhere else we serve.`,
      `Used containers start at ${price('10ft-used-shipping-container')} for a 10ft, ${price('20ft-used-shipping-container')} for a 20ft and ${price('40ft-used-shipping-container')} for a 40ft.`,
      `Compare the delivered total, not only the box price. A container that looks cheap nearby can cost more once delivery and fees are added.`,
      `Request a free delivered quote with your ZIP code and we reply with your exact total.`,
    ],
    sections: [
      {
        heading: `What "near me" means when you buy a used container`,
        paragraphs: [
          `When buyers search for used shipping containers for sale near me, they want two things: a sound container at a fair price, and an easy way to get it onto their land. A local yard can be handy if there is one close by, but many areas have only one or two sellers, and their prices and stock vary.`,
          `We work differently. Our yard is in Houston, TX at 1734 Elmview Drive, and we deliver by truck to your address. That keeps one set of prices for every buyer, with delivery priced by state so you can see the real cost before you commit. You can also ask about a yard visit or pickup in Houston.`,
        ],
      },
      {
        heading: `Used shipping container prices: current starting prices`,
        paragraphs: [
          `These are the current starting prices for the used containers we sell. They are the price of the container itself, before delivery and sales tax. For how a full price is built, see the [shipping container cost guide](/guides/shipping-container-cost/) and [how much a container costs to buy](/guides/how-much-is-a-shipping-container-to-buy/).`,
        ],
        table: {
          caption: `Used container starting prices`,
          headers: ['Model', 'Grade', 'Starting price'],
          rows: [
            ['[10ft used container](/products/10ft-used-shipping-container/)', 'Wind and watertight', price('10ft-used-shipping-container')],
            ['[20ft used container](/products/20ft-used-shipping-container/)', 'Wind and watertight', price('20ft-used-shipping-container')],
            ['[20ft cargo-worthy container](/products/20ft-cargo-worthy-shipping-container/)', 'Cargo-worthy', price('20ft-cargo-worthy-shipping-container')],
            ['[40ft used container](/products/40ft-used-shipping-container/)', 'Wind and watertight', price('40ft-used-shipping-container')],
            ['[40ft high cube used container](/products/40ft-high-cube-used-shipping-container/)', 'Used, extra height', price('40ft-high-cube-used-shipping-container')],
          ],
        },
        quoteAfter: true,
      },
      {
        heading: `Delivery price to your state`,
        paragraphs: [
          `This is the delivery price per container to every state we serve, from our Houston, TX yard. Find your state, add the delivery price to the container price above, and you have your total before sales tax. Your quote confirms the exact delivery cost for your ZIP code. The [delivery page](/delivery/) explains how the truck delivery works.`,
        ],
        table: {
          caption: `Delivery price per container by state, cheapest first`,
          headers: ['State', 'Delivery', 'State', 'Delivery', 'State', 'Delivery'],
          rows: stateRows,
        },
        image: img(NEAR_ME, '1', `Red truck beside a yard machine lifting a shipping container in a container yard`, `Containers are loaded onto trucks at the yard, so your delivery price depends on your state.`),
      },
      {
        heading: `20-foot shipping container for sale near me`,
        paragraphs: [
          `Most buyers who search for a 20-foot shipping container for sale near me want the standard storage size. A 20ft container is ${SIZES['20'].extDimensions} outside and holds about ${SIZES['20'].cubicVolume} inside. It fits on a standard tilt-bed truck and needs only a small level pad. Our [used 20ft container](/products/20ft-used-shipping-container/) starts at ${price('20ft-used-shipping-container')}, and the [20 foot container guide](/guides/20-foot-shipping-container-for-sale/) covers every grade.`,
        ],
      },
      {
        heading: `10 foot shipping container for sale near me`,
        paragraphs: [
          `If you have a small yard, a 10 foot shipping container for sale near me is the easiest to place. It is ${SIZES['10'].extDimensions} outside, with about ${SIZES['10'].cubicVolume} inside. Our [used 10ft container](/products/10ft-used-shipping-container/) starts at ${price('10ft-used-shipping-container')}. See the [10 foot container guide](/guides/10-foot-shipping-container-for-sale/) for sizes, and our [second hand container guide](/guides/second-hand-shipping-containers-for-sale/) for what condition to expect.`,
        ],
      },
      {
        heading: `What to ask any seller of used containers`,
        paragraphs: [`Whether you buy from us or from a yard down the road, ask for these in writing:`],
        bulletPoints: [
          `**Photos of the exact container,** inside and out, not a stock picture.`,
          `**The delivered total,** including delivery, fees and sales tax.`,
          `**The grade:** wind and watertight, cargo-worthy or one-trip. See the [grades guide](/guides/shipping-container-grades-explained/).`,
          `**An inspection right and a warranty.** Ours include a delivery inspection right and a structural weather-tightness warranty, set out on the [shipping and returns page](/shipping-returns/).`,
        ],
        image: img(NEAR_ME, '2', `Black truck with a trailer carrying stacked blue shipping containers on a gravel lot`, `Ask for photos and the grade of the exact container before it is loaded and delivered.`),
      },
      {
        heading: `Is your site ready for delivery?`,
        paragraphs: [
          `The truck needs a clear route and the container needs firm, level, well-drained ground. Walk the route and check the access width, overhead wires and the space to tilt and slide the box off. The [delivery and site prep guide](/guides/shipping-container-delivery-and-site-prep/) has the full checklist.`,
        ],
      },
      {
        heading: `How to buy a used container with a free quote`,
        paragraphs: [`You can start without a phone call. The steps are short:`],
        bulletPoints: [
          `**Pick your container** from the table above or browse [used shipping containers for sale](/used-shipping-containers-for-sale/).`,
          `**Request your free quote** with the button on this page or on the product page. Tell us your delivery ZIP code and the size you need.`,
          `**We reply with your delivered total,** usually within one business day: the price, the delivery cost for your ZIP code and sales tax.`,
          `**Approve the quote and pay** by bank wire / ACH, Zelle or cryptocurrency. We schedule delivery as soon as payment is received.`,
        ],
        quoteAfter: true,
      },
      {
        heading: `Sales tax, payment and what happens next`,
        paragraphs: [
          `Prices on the site do not include sales tax. Tax is calculated from your delivery ZIP code and added to the quote and payment details we email you. The full policy is on the [shipping and returns page](/shipping-returns/). A member of our sales team will reply from our sales address, usually within one business day. Browse every size in [shipping containers for sale](/shipping-containers-for-sale/).`,
        ],
      },
    ],
    featuredProducts: ['20ft-used-shipping-container', '40ft-used-shipping-container', '10ft-used-shipping-container', '20ft-cargo-worthy-shipping-container'],
    leadModel: 'used shipping container',
    faqs: [
      {
        question: `Do you have used containers near me?`,
        answer: `Our yard is in Houston, TX, and we deliver to your address by truck. Delivery is free to Texas and priced by state elsewhere. Request a free quote with your ZIP code to see your delivered total.`,
      },
      {
        question: `How much is a used shipping container?`,
        answer: `A used 10ft starts at ${price('10ft-used-shipping-container')}, a used 20ft at ${price('20ft-used-shipping-container')} and a used 40ft at ${price('40ft-used-shipping-container')}. Delivery and sales tax are added in your quote.`,
      },
      {
        question: `How much is delivery to my state?`,
        answer: `Delivery is priced by state from our Houston yard. For example it is free to Texas, ${delivery('OK')} to Oklahoma, ${delivery('GA')} to Georgia, ${delivery('IL')} to Illinois and ${delivery('CA')} to California. The table above lists every state.`,
      },
      {
        question: `Can I visit the yard or pick up a container?`,
        answer: `Ask us about a yard visit or pickup in Houston, TX. Visits are arranged in advance, so contact us first.`,
      },
      {
        question: `How do I get an exact price for my address?`,
        answer: `Request a free quote with your ZIP code and the container you want. We reply with the price, delivery and total, usually within one business day.`,
      },
    ],
    relatedCategories: ['/used-shipping-containers-for-sale/', '/20ft-shipping-containers-for-sale/', '/10ft-shipping-containers-for-sale/', '/shipping-containers-for-sale/'],
    relatedGuides: ['/guides/second-hand-shipping-containers-for-sale/', '/guides/shipping-container-delivery-and-site-prep/', '/guides/how-much-is-a-shipping-container-to-buy/'],
  },

  // ------------------------------------------------------------------ 33. TEXAS CONTAINER HOMES (commercial)
  {
    slug: TEXAS,
    path: `/guides/${TEXAS}/`,
    category: 'buying-delivery',
    navLabel: 'Container Homes Texas',
    h1: 'Container Homes in Texas: Prices, Rules and How to Buy',
    title: 'Container Homes Texas: Prices, Rules & Free Quote',
    metaDescription:
      'Thinking about container homes in Texas? Compare real starting prices, Texas heat and permit points, delivery from our Houston yard and get a free quote.',
    primaryKeyword: 'container homes texas',
    keywordMetrics: '390 / KD 22',
    supportingKeywords: ['texas container homes', 'shipping container homes texas'],
    publishedDate: '2026-12-25',
    updatedDate: '2026-12-25',
    summary: `Container homes in Texas suit buyers who want land, space and a quicker build. We ship from our Houston, TX yard, so Texas buyers are our closest customers. This guide compares real starting prices, explains what Texas heat, humidity and local rules mean for a container home, covers foundations, utilities and build time, and shows how to get a free delivered quote.`,
    heroImage: img(TEXAS, 'hero', 'Single-storey house with a covered porch, black-framed windows and desert planting under a blue sky'),
    keyTakeaways: [
      `Our container homes start at ${price('custom-20ft-shipping-container-home-with-water-tank')} for a custom 20ft home with a water tank and ${price('custom-40ft-shipping-container-house')} for a custom 40ft house. Design-led and larger homes cost more.`,
      `Texas rules are set locally. Check your city, county and any HOA before you buy, and ask about flood and deed rules in your area.`,
      `Heat and humidity matter: ask about insulation, shade, ventilation and an elevated, dry base.`,
      `Each home is built to order and ready to ship ${BUILD_DAYS.min} to ${BUILD_DAYS.max} days after payment, plus delivery time. Request a free delivered quote with your Texas ZIP code.`,
    ],
    sections: [
      {
        heading: `Why buy container homes in Texas?`,
        paragraphs: [
          `Texas has space, a long building season and plenty of buyers who want a home they can place quickly on their own land. Shipping container homes fit that picture. They are built off site, so you avoid a long on-site build, and a single container makes a low-cost cabin, guest house or first home. Buyers also search for texas container homes and shipping container homes texas because they want to know what is available, what it costs and what the rules are.`,
          `We ship from Houston, TX, so Texas is our home market. Our [Texas page](/shipping-containers-for-sale/texas/) and [Houston page](/shipping-containers-for-sale/houston-tx/) cover containers. This guide covers homes: prices, Texas conditions, and how to buy.`,
        ],
      },
      {
        heading: `Container home prices for Texas buyers`,
        paragraphs: [
          `These are the current starting prices for the homes we sell. They are the depot price of the home itself. Delivery of a home is quoted for your ZIP code, and the exact specification is confirmed with you before you buy.`,
        ],
        table: {
          caption: `Container home starting prices`,
          headers: ['Home', 'Type', 'Starting price'],
          rows: [
            ['[Custom 20ft home with water tank](/products/custom-20ft-shipping-container-home-with-water-tank/)', '20ft, water tank', price('custom-20ft-shipping-container-home-with-water-tank')],
            ['[40ft luxury prefab modern home](/products/40ft-luxury-good-quality-prefab-modern-container-home/)', '40ft, modern prefab', price('40ft-luxury-good-quality-prefab-modern-container-home')],
            ['[Custom 40ft container house](/products/custom-40ft-shipping-container-house/)', '40ft, off-grid options', price('custom-40ft-shipping-container-house')],
            ['[20ft pre-assembled container home](/products/20ft-pre-assembled-container-home/)', '20ft, off-grid options', price('20ft-pre-assembled-container-home')],
            ['[2-story home with rooftop deck](/products/2-story-shipping-container-home-with-rooftop-deck/)', 'Two storey, rooftop deck', price('2-story-shipping-container-home-with-rooftop-deck')],
            ['[Modern single-storey house with deck](/products/modern-single-storey-container-house-with-spacious-deck/)', 'Single storey, deck', price('modern-single-storey-container-house-with-spacious-deck')],
          ],
        },
        quoteAfter: true,
      },
      {
        heading: `Texas heat, humidity and storms`,
        paragraphs: [
          `A container home in Texas must cope with long, hot summers, humid air near the Gulf and the occasional severe storm. That is a design question as much as a price question. Ask every seller about:`,
        ],
        bulletPoints: [
          `**Insulation and glazing,** because steel gets hot in direct sun and large windows add heat.`,
          `**Shade and ventilation:** a covered porch, a deck roof or a light roof colour all help.`,
          `**A dry, raised base.** Near the coast and on flat ground, an elevated base keeps the underside dry and away from standing water.`,
          `**Corrosion protection,** especially in humid or coastal areas.`,
        ],
        image: img(TEXAS, '1', `Open grassland with oak trees lit by a low golden sun`, `Open land makes placement simpler, and shade from trees and a covered porch help in Texas summers.`),
      },
      {
        heading: `Permits and rules for container homes in Texas`,
        paragraphs: [
          `Texas leaves most land-use decisions to cities, counties and homeowners associations, so the rules depend on where you build. Houston, for example, has no traditional use-based zoning code, but private deed restrictions and floodplain rules can still decide what you may place on a lot. Rural counties differ again, and permits for dwellings and septic systems are common.`,
          `Before you buy, call your local planning or permitting office, check any HOA or deed restrictions, and ask about flood zones. Our [permits by state guide](/guides/shipping-container-permits-by-state/) lists the questions to ask. This is general information, not legal advice, so confirm with your local authority.`,
        ],
      },
      {
        heading: `Foundation, utilities and what the price does not include`,
        paragraphs: [`The price of a container home is not the whole project. Budget for these on top:`],
        bulletPoints: [
          `**Delivery.** Homes are quoted for your ZIP code.`,
          `**A foundation.** The home needs a level, stable base. See the [foundation guide](/guides/shipping-container-home-foundations/).`,
          `**Utilities.** Water, power and sewer or septic, or an off-grid system. Several of our homes list off-grid options, so ask exactly what is included.`,
          `**Permits and approvals.** See above.`,
          `**Sales tax.** Calculated from your delivery ZIP code.`,
        ],
        image: img(TEXAS, '2', `Small house raised on stilts with an outside staircase on a beach at dusk`, `Near the coast, a raised base keeps the underside dry. Check access and drainage on your own site first.`),
      },
      {
        heading: `How long does a container home take in Texas?`,
        paragraphs: [
          `Each of our homes is built to order. It is ready to ship ${BUILD_DAYS.min} to ${BUILD_DAYS.max} days after payment, plus delivery time from our Houston yard to your site. Use that time to prepare the foundation and utilities, so the home can be set in place as soon as it arrives.`,
        ],
      },
      {
        heading: `More guides before you decide`,
        paragraphs: [
          `Compare styles in the [container home ideas guide](/guides/shipping-container-home-ideas/), budget with the [cost guide](/guides/how-much-do-shipping-container-homes-cost/), and see ready-made and custom options in our [prefabricated container homes guide](/guides/prefabricated-shipping-container-homes/) and [custom container homes guide](/guides/custom-shipping-container-homes/).`,
        ],
      },
      {
        heading: `How to buy a container home in Texas with a free quote`,
        paragraphs: [`Buying is simple, and we confirm the details with you first:`],
        bulletPoints: [
          `**Pick your home** from the table above or browse [container homes for sale](/shipping-container-homes-for-sale/).`,
          `**Request a free delivered quote** with your Texas ZIP code. We confirm the price, inclusions, build time and delivery in writing.`,
          `**Approve the quote and pay** by bank wire / ACH, Zelle or cryptocurrency. We email the payment details.`,
          `**We build and deliver** your home, then you set it on your prepared base.`,
        ],
        quoteAfter: true,
      },
      {
        heading: `Sales tax, payment and what happens next`,
        paragraphs: [
          `Prices on the site do not include sales tax. Tax is calculated from your delivery ZIP code and added to the quote and payment details we email you. The full policy is on the [shipping and returns page](/shipping-returns/). A member of our sales team will reply from our sales address, usually within one business day. Looking for something smaller? See [tiny house container homes](/tiny-house-container-homes/).`,
        ],
      },
    ],
    featuredProducts: ['custom-20ft-shipping-container-home-with-water-tank', 'custom-40ft-shipping-container-house', '20ft-pre-assembled-container-home', '2-story-shipping-container-home-with-rooftop-deck'],
    leadModel: 'container home',
    faqs: [
      {
        question: `How much do container homes cost in Texas?`,
        answer: `Our homes start at ${price('custom-20ft-shipping-container-home-with-water-tank')} for a custom 20ft home with a water tank and ${price('custom-40ft-shipping-container-house')} for a custom 40ft house. Larger and design-led homes cost more. Delivery, a foundation, utilities and permits are extra.`,
      },
      {
        question: `Are container homes allowed in Texas?`,
        answer: `Rules are set by cities, counties and HOAs, so it depends where you build. Check with your local planning office, any deed restrictions and flood rules before you buy.`,
      },
      {
        question: `Are container homes good for Texas heat?`,
        answer: `They can be, with good insulation, shade, ventilation and the right glazing. Ask each seller what insulation and cooling the home includes.`,
      },
      {
        question: `How long does a container home take to build?`,
        answer: `Each home is built to order and ready to ship ${BUILD_DAYS.min} to ${BUILD_DAYS.max} days after payment, plus delivery time from our Houston yard.`,
      },
      {
        question: `How do I get an exact price for my Texas address?`,
        answer: `Request a free quote with your ZIP code and the home you want. We reply with the price, inclusions, build time and delivery, usually within one business day.`,
      },
    ],
    relatedCategories: ['/shipping-container-homes-for-sale/', '/tiny-house-container-homes/', '/prefab-shipping-container-homes/', '/shipping-containers-for-sale/'],
    relatedGuides: ['/guides/buy-shipping-container-home/', '/guides/custom-shipping-container-homes/', '/guides/shipping-container-permits-by-state/', '/guides/how-much-do-shipping-container-homes-cost/', '/guides/container-home-builders/'],
  },
];
