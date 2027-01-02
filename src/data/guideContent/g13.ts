import { GuidePageData } from '../../types/seo';
import { BUILD_DAYS } from '../../lib/leadTime';
import { img, price } from './helpers';

const POOL = 'container-pools-for-sale';
const CUSTOM = 'custom-shipping-container-homes';

export const GUIDES_GROUP_13: GuidePageData[] = [
  // ------------------------------------------------------------------ 28. CONTAINER POOLS (transactional)
  {
    slug: POOL,
    path: `/guides/${POOL}/`,
    category: 'buying-delivery',
    navLabel: 'Container Pools for Sale',
    h1: 'Container Pools for Sale: Sizes, Prices and How to Buy',
    title: 'Container Pools for Sale: Sizes, Prices & Free Quote',
    metaDescription:
      'Buying a container pool? Compare 20ft and 40ft container swimming pools, current prices, installation needs, build time and get a free delivered quote.',
    primaryKeyword: 'container pool',
    keywordMetrics: '14,800 / KD 11',
    supportingKeywords: ['container swimming pool', 'container pool for sale'],
    publishedDate: '2026-12-20',
    updatedDate: '2026-12-20',
    summary: `A container pool is a swimming pool built into a steel shipping container, delivered ready to place in your yard. This guide compares the 20ft and 40ft container swimming pools we sell, shows current prices, explains above ground and in-ground installation, lists what to prepare on site and what to budget, and shows how to get a free delivered quote.`,
    heroImage: img(POOL, 'hero', 'Modern white house with large glass doors opening onto a rectangular swimming pool'),
    keyTakeaways: [
      `A container pool is a steel shipping container fitted out as a swimming pool, so it arrives as one unit instead of being dug and built on site.`,
      `Our container swimming pools start at ${price('20ft-portable-container-swimming-pool')} for a 20ft portable pool and ${price('40ft-shipping-container-pool')} for a 40ft pool.`,
      `Each pool is built to order and ready to ship ${BUILD_DAYS.min} to ${BUILD_DAYS.max} days after payment, plus delivery time.`,
      `Prepare the base, access, water and power, and check local pool rules. Request a free delivered quote with your ZIP code.`,
    ],
    sections: [
      {
        heading: `What is a container pool?`,
        paragraphs: [
          `A container pool is a swimming pool made from a steel shipping container. The container is cut, sealed and fitted out as a pool at the factory, then delivered to your property in one piece. Buyers also call it a container swimming pool or a shipping container pool. The attraction is speed and a clean, modern look: instead of weeks of digging and building, you prepare a base and the pool is set in place.`,
          `Container pools are popular for backyards, holiday homes, cabins and rentals where a full-size built pool is too costly or too big. They come in 20ft and 40ft lengths, and some models add decks, heating, lighting and viewing windows. The sections below show real starting prices and what to prepare.`,
        ],
      },
      {
        heading: `Container pool prices: current starting prices`,
        paragraphs: [
          `These are the current starting prices for the container pools we sell. They are the depot price of the pool itself. Delivery is quoted for your ZIP code, and the exact specification is confirmed with you before you buy.`,
        ],
        table: {
          caption: `Container swimming pool starting prices`,
          headers: ['Pool', 'Size', 'Starting price'],
          rows: [
            ['[20ft portable container pool](/products/20ft-portable-container-swimming-pool/)', '20ft', price('20ft-portable-container-swimming-pool')],
            ['[20ft pool with side staircase](/products/20ft-shipping-container-swimming-pool-with-convenient-side-staircase/)', '20ft', price('20ft-shipping-container-swimming-pool-with-convenient-side-staircase')],
            ['[20ft foldable container pool](/products/20ft-mobile-foldable-fully-automatic-container-swimming-pool/)', '20ft', price('20ft-mobile-foldable-fully-automatic-container-swimming-pool')],
            ['[40ft shipping container pool](/products/40ft-shipping-container-pool/)', '40ft', price('40ft-shipping-container-pool')],
            ['[12m / 40ft portable container pool](/products/12m-40ft-portable-container-swimming-pool/)', '40ft', price('12m-40ft-portable-container-swimming-pool')],
            ['[20ft luxury pool with glass viewing panel](/products/20ft-luxury-container-swimming-pool-with-glass-viewing-panel/)', '20ft', price('20ft-luxury-container-swimming-pool-with-glass-viewing-panel')],
            ['[20ft container plunge pool](/products/20ft-container-pool/)', '20ft', price('20ft-container-pool')],
            ['[40ft container swim pool](/products/40ft-container-swim-pool/)', '40ft', price('40ft-container-swim-pool')],
          ],
        },
        quoteAfter: true,
      },
      {
        heading: `20ft or 40ft container pool?`,
        paragraphs: [
          `The size decides how you will use the pool. A 20ft container pool is 20 feet long and 8 feet wide outside. It suits cooling off, relaxing and small groups, and it fits smaller yards. A 40ft container pool is twice the length, and our 40ft swim pool is described as having space for lap swimming.`,
          `Plan a larger area than the pool itself. You will need room for the delivery truck, for a deck or surround, and for the equipment and access the model requires. Our product pages list the features of each model, and we confirm the specification in your quote.`,
        ],
        image: img(POOL, '1', `Curved swimming pool beside a timber deck in a tropical garden`, `A deck or surround around the pool is part of the plan, so allow space beyond the container footprint.`),
      },
      {
        heading: `Above ground or in-ground installation`,
        paragraphs: [
          `A container pool can be placed above ground on a prepared base, or set into the ground. Above ground installs are simpler: you need a level, engineered base and access for the truck. In-ground installs need excavation, drainage and an engineered base, and we recommend a site survey before you order. Some models, such as our 40ft container swim pool, are available above ground or in-ground. Ask which option your chosen model supports.`,
        ],
      },
      {
        heading: `What to prepare on site`,
        paragraphs: [`Prepare these before delivery day:`],
        bulletPoints: [
          `**A level, engineered base.** The filled pool is very heavy, so the ground must be firm and designed for the load.`,
          `**Truck access.** A clear route with no low wires or branches, and room to unload. The [delivery and site prep guide](/guides/shipping-container-delivery-and-site-prep/) has the checklist.`,
          `**Water and power.** Heated and lit models need power, and the pool needs a water supply. Confirm the requirements for your model.`,
          `**Permits and safety rules.** Pools usually need a permit and a safety barrier or fence. Check with your local planning office. The [permits by state guide](/guides/shipping-container-permits-by-state/) explains what to ask.`,
        ],
        image: img(POOL, '2', `Small swimming pool with a steel ladder, timber deck and a blue parasol in a walled garden`, `Prepare the base, access and utilities while your pool is built, so it can be placed as soon as it arrives.`),
      },
      {
        heading: `What to budget on top of the pool price`,
        paragraphs: [
          `The price of the pool is not the whole project. Budget for delivery, which is quoted for your ZIP code, the base or excavation, water and power connections, any deck or fencing, and sales tax calculated from your delivery ZIP code. Whether pumps, filtration and heating are included depends on the model, so we confirm what comes with your pool in writing.`,
        ],
      },
      {
        heading: `How long does a container pool take?`,
        paragraphs: [
          `Each of our container pools is built to order. It is ready to ship ${BUILD_DAYS.min} to ${BUILD_DAYS.max} days after payment, plus delivery time to your site. Use that time to prepare the base and utilities. For a larger project, such as a pool beside a new home, see our [container homes for sale](/shipping-container-homes-for-sale/).`,
        ],
      },
      {
        heading: `How to buy a container pool with a free quote`,
        paragraphs: [`Buying is simple, and we confirm the details with you first:`],
        bulletPoints: [
          `**Pick your pool** from the table above or browse [container pools for sale](/shipping-container-pools/).`,
          `**Request a free delivered quote** with your ZIP code. We confirm the price, inclusions, build time and delivery in writing.`,
          `**Approve the quote and pay** by bank wire / ACH, Zelle or cryptocurrency. We email the payment details.`,
          `**We build and deliver** your pool, then you set it on your prepared base.`,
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
    featuredProducts: ['20ft-portable-container-swimming-pool', '40ft-shipping-container-pool', '20ft-shipping-container-swimming-pool-with-convenient-side-staircase', '12m-40ft-portable-container-swimming-pool'],
    leadModel: 'container pool',
    faqs: [
      {
        question: `How much does a container pool cost?`,
        answer: `Our container swimming pools start at ${price('20ft-portable-container-swimming-pool')} for a 20ft portable pool and ${price('40ft-shipping-container-pool')} for a 40ft pool. Delivery, the base, utilities and permits are extra.`,
      },
      {
        question: `Can a container pool go in the ground?`,
        answer: `Some models can. In-ground installs need excavation, drainage and an engineered base, and we recommend a site survey before you order. Ask which option your chosen model supports.`,
      },
      {
        question: `How long does a container pool take to build?`,
        answer: `Each pool is built to order and ready to ship ${BUILD_DAYS.min} to ${BUILD_DAYS.max} days after payment, plus delivery time to your site.`,
      },
      {
        question: `Do I need a permit for a container pool?`,
        answer: `Usually yes. Pools commonly need a permit and a safety barrier or fence. Check with your local planning office before you buy.`,
      },
      {
        question: `How do I get an exact price for my address?`,
        answer: `Request a free quote with your ZIP code and the pool you want. We reply with the price, inclusions, build time and delivery, usually within one business day.`,
      },
    ],
    relatedCategories: ['/shipping-container-pools/', '/shipping-containers-for-sale/', '/shipping-container-homes-for-sale/', '/storage-containers-for-sale/'],
    relatedGuides: ['/guides/shipping-container-delivery-and-site-prep/', '/guides/shipping-container-permits-by-state/', '/guides/20-foot-shipping-container-for-sale/'],
  },

  // ------------------------------------------------------------------ 29. CUSTOM HOMES (commercial)
  {
    slug: CUSTOM,
    path: `/guides/${CUSTOM}/`,
    category: 'buying-delivery',
    navLabel: 'Custom Container Homes',
    h1: 'Custom Shipping Container Homes: Prices, Options and How to Buy',
    title: 'Custom Shipping Container Homes: Prices & Options',
    metaDescription:
      'Compare custom shipping container homes: real starting prices for single 20ft and 40ft homes, off grid options, what is included and how to get a quote.',
    primaryKeyword: 'custom shipping container homes',
    keywordMetrics: '170 / KD 14',
    supportingKeywords: ['off grid shipping container homes', 'single shipping container home'],
    publishedDate: '2026-12-20',
    updatedDate: '2026-12-20',
    summary: `Custom shipping container homes let you choose the size, layout and features before the home is built. This guide compares real starting prices for single-container 20ft and 40ft homes, explains what off grid options mean and what to check, covers what is not in the price and how long a home takes, and shows how to get a free delivered quote.`,
    heroImage: img(CUSTOM, 'hero', 'Small timber cabin with a covered porch among tall trees in a forest'),
    keyTakeaways: [
      `Custom single-container homes start at ${price('custom-20ft-shipping-container-house')} for a 20ft house and ${price('custom-40ft-shipping-container-house')} for a 40ft house.`,
      `Several models list off grid options, such as a water tank. Ask exactly what is included before you buy.`,
      `Each home is built to order and ready to ship ${BUILD_DAYS.min} to ${BUILD_DAYS.max} days after payment, plus delivery time.`,
      `The home price is not the full cost. Budget for delivery, a foundation, utilities and permits.`,
    ],
    sections: [
      {
        heading: `What are custom shipping container homes?`,
        paragraphs: [
          `Custom shipping container homes are built to order from steel containers, so you can agree the size, the layout and the features before work starts. A single shipping container home uses one 20ft or 40ft container, which keeps the price low and the build simple. Larger homes combine several containers. Because each home is built to order, you can talk through what you need, and we confirm the specification in writing before you pay.`,
          `Single-container homes suit guest houses, cabins, rentals, studios and compact first homes. The sections below show real starting prices, how to think about off grid features and what to budget on top. If you want to compare with ready-made options first, see our [prefabricated container homes guide](/guides/prefabricated-shipping-container-homes/).`,
        ],
      },
      {
        heading: `Custom container home prices`,
        paragraphs: [
          `These are the current starting prices for the custom and single-container homes we sell. They are the depot price of the home itself. Delivery is quoted for your ZIP code, and the exact specification is confirmed with you before you buy.`,
        ],
        table: {
          caption: `Custom single-container home starting prices`,
          headers: ['Home', 'Size', 'Starting price'],
          rows: [
            ['[Custom 20ft container house](/products/custom-20ft-shipping-container-house/)', '20ft', price('custom-20ft-shipping-container-house')],
            ['[Custom 20ft home with water tank](/products/custom-20ft-shipping-container-home-with-water-tank/)', '20ft', price('custom-20ft-shipping-container-home-with-water-tank')],
            ['[Custom 20ft cozy cabin](/products/custom-20ft-cozy-cabin-container-house/)', '20ft', price('custom-20ft-cozy-cabin-container-house')],
            ['[Custom 40ft container house](/products/custom-40ft-shipping-container-house/)', '40ft', price('custom-40ft-shipping-container-house')],
            ['[20ft pre-assembled container home](/products/20ft-pre-assembled-container-home/)', '20ft', price('20ft-pre-assembled-container-home')],
          ],
        },
        quoteAfter: true,
      },
      {
        heading: `Single shipping container home: 20ft or 40ft?`,
        paragraphs: [
          `The size decides how the home is used. A 20ft container gives about 160 square feet of floor outside, enough for a studio, a guest house, a home office or a compact tiny home. A 40ft container gives about 320 square feet, enough for a one-bedroom home with a kitchen and bathroom. The usable inside width of a container is about 7 feet 8 inches, so layouts run lengthwise.`,
          `If you may want more space later, a container home can grow: you can add another container later. See the [home plans guide](/guides/shipping-container-home-plans/) for layouts that work.`,
        ],
        image: img(CUSTOM, '1', `Open-plan kitchen with timber cabinets, a breakfast island and a large window`, `Kitchens, bathrooms and finishes differ by model, so confirm the specification of your home in writing.`),
      },
      {
        heading: `Off grid shipping container homes: what to check`,
        paragraphs: [
          `Several of our homes list off grid options, and one comes with a water tank. Off grid means the home does not depend on mains services, so before you buy ask exactly what is included and what you must supply. Check:`,
        ],
        bulletPoints: [
          `**Power.** Is there a solar or battery option, or must you connect to a generator or mains supply?`,
          `**Water.** What water storage comes with the home, and how will you fill and treat it?`,
          `**Waste.** What sewer or septic arrangement does your site need?`,
          `**Heating and cooling.** What insulation is fitted, and what heating or air conditioning is included?`,
          `**Rules.** Off grid living is regulated differently in each state and county. Check with your local planning office. See [permits by state](/guides/shipping-container-permits-by-state/).`,
        ],
      },
      {
        heading: `What the home price does not include`,
        paragraphs: [`The price of a custom container home is not the whole project. Budget for these on top:`],
        bulletPoints: [
          `**Delivery.** Homes are quoted for your ZIP code.`,
          `**A foundation.** The home needs a level, stable base. See the [foundation guide](/guides/shipping-container-home-foundations/).`,
          `**Utilities.** Water, power and sewer or septic connections, or an off grid system.`,
          `**Permits and approvals.** Rules vary by state and county.`,
          `**Sales tax.** Calculated from your delivery ZIP code.`,
        ],
        image: img(CUSTOM, '2', `Mountain cabin with solar panels on the roof beneath rocky peaks`, `Power, water and waste are the main things to plan for an off grid home.`),
      },
      {
        heading: `How long does a custom container home take?`,
        paragraphs: [
          `Each of our homes is built to order. It is ready to ship ${BUILD_DAYS.min} to ${BUILD_DAYS.max} days after payment, plus delivery time to your site. Use that time to prepare the foundation and utilities so the home can be set in place as soon as it arrives. If you want a different layout from a listed model, tell us before you order, because changes are easier to make before the build starts.`,
        ],
      },
      {
        heading: `How to buy a custom container home with a free quote`,
        paragraphs: [`Buying is simple, and we confirm the details with you first:`],
        bulletPoints: [
          `**Pick your home** from the table above or browse [container homes for sale](/shipping-container-homes-for-sale/).`,
          `**Request a free delivered quote** with your ZIP code. Tell us the size, the features you want and whether the site will be off grid.`,
          `**We reply with the price, inclusions, build time and delivery** in writing, usually within one business day.`,
          `**Approve the quote and pay** by bank wire / ACH, Zelle or cryptocurrency. We build and deliver your home.`,
        ],
        quoteAfter: true,
      },
      {
        heading: `Sales tax, payment and what happens next`,
        paragraphs: [
          `Prices on the site do not include sales tax. Tax is calculated from your delivery ZIP code and added to the quote and payment details we email you. The full policy is on the [shipping and returns page](/shipping-returns/). A member of our sales team will reply from our sales address, usually within one business day. Looking for something smaller or more luxurious? See [tiny house container homes](/tiny-house-container-homes/) and the [luxury container homes guide](/guides/luxury-container-homes/).`,
        ],
      },
    ],
    featuredProducts: ['custom-20ft-shipping-container-house', 'custom-20ft-shipping-container-home-with-water-tank', 'custom-40ft-shipping-container-house', '20ft-pre-assembled-container-home'],
    leadModel: 'custom container home',
    faqs: [
      {
        question: `How much do custom shipping container homes cost?`,
        answer: `Custom single-container homes start at ${price('custom-20ft-shipping-container-house')} for a 20ft house and ${price('custom-40ft-shipping-container-house')} for a 40ft house. Delivery, a foundation, utilities and permits are extra.`,
      },
      {
        question: `What is a single shipping container home?`,
        answer: `It is a home built from one 20ft or 40ft container. A 20ft gives about 160 square feet and a 40ft about 320 square feet of floor.`,
      },
      {
        question: `Can a container home be off grid?`,
        answer: `Several of our homes list off grid options, and one includes a water tank. Ask exactly what is included for power, water and waste, and check local rules.`,
      },
      {
        question: `How long does a custom container home take to build?`,
        answer: `Each home is built to order and ready to ship ${BUILD_DAYS.min} to ${BUILD_DAYS.max} days after payment, plus delivery time to your site.`,
      },
      {
        question: `How do I get an exact price for my address?`,
        answer: `Request a free quote with your ZIP code and the home you want. We reply with the price, inclusions, build time and delivery, usually within one business day.`,
      },
    ],
    relatedCategories: ['/shipping-container-homes-for-sale/', '/tiny-house-container-homes/', '/prefab-shipping-container-homes/', '/shipping-containers-for-sale/'],
    relatedGuides: ['/guides/container-home-manufacturers/', '/guides/prefabricated-shipping-container-homes/', '/guides/contemporary-shipping-container-homes/', '/guides/container-homes-texas/', '/guides/container-home-builders/'],
  },
];
