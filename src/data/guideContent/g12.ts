import { GuidePageData } from '../../types/seo';
import { DELIVERY_RATES, US_STATES } from '../deliveryRates';
import { BUILD_DAYS } from '../../lib/leadTime';
import { img, price } from './helpers';

const REEFER = 'reefer-containers-for-sale';
const TWO_STORY = 'two-story-shipping-container-homes';
const delivery = (code: string) => (DELIVERY_RATES[code] === 0 ? 'Free' : `$${DELIVERY_RATES[code].toLocaleString('en-US')}`);

export const GUIDES_GROUP_12: GuidePageData[] = [
  // ------------------------------------------------------------------ 26. REEFER CONTAINERS (transactional)
  {
    slug: REEFER,
    path: `/guides/${REEFER}/`,
    category: 'buying-delivery',
    navLabel: 'Reefer Containers for Sale',
    h1: 'Reefer Containers for Sale: Sizes, Prices and How to Buy',
    title: 'Reefer Containers for Sale: Sizes, Prices & Free Quote',
    metaDescription:
      'Buying a reefer container? Compare 10ft, 20ft and 40ft refrigerated containers, current prices, power needs, delivery by state and get a free quote.',
    primaryKeyword: 'reefer container',
    keywordMetrics: '1,300 / KD 10',
    supportingKeywords: ['refrigerated container for sale', '40 feet reefer container'],
    publishedDate: '2026-12-19',
    updatedDate: '2026-12-19',
    summary: `A reefer container is a steel shipping container with insulated walls and a built-in refrigeration unit, used as cold or frozen storage. This guide compares the 10ft, 20ft and 40ft refrigerated containers we sell, shows current prices, explains the power and site needs, lists what delivery adds by state, and shows how to get a free quote.`,
    heroImage: img(REEFER, 'hero', 'Stacked white refrigerated containers with cooling units on the end walls in a container yard'),
    keyTakeaways: [
      `A reefer container has insulated walls and a built-in refrigeration unit, so it can hold chilled or frozen goods on your own site.`,
      `Our refrigerated containers start at ${price('10ft-refrigerated-shipping-container')} for a used 10ft, ${price('20ft-refrigerated-container-unit-b')} for a new 20ft and ${price('40ft-refrigerated-shipping-container')} for a new 40ft.`,
      `A reefer needs a suitable electrical supply on site. Confirm the requirement in your quote before you buy.`,
      `Request a free delivered quote with your ZIP code and we reply with your exact total.`,
    ],
    sections: [
      {
        heading: `What is a reefer container?`,
        paragraphs: [
          `A reefer container is a refrigerated shipping container. It is the same steel box as a standard container, but with insulated walls and a refrigeration unit built into one end. The unit holds the set temperature, so the container works as cold or frozen storage for food, drink, produce and other temperature-sensitive goods. Buyers also call it a refrigerated container, a cold storage container or a portable walk-in cooler.`,
          `People who search for a reefer container for sale usually want one of three things: extra cold storage for a restaurant or shop, a cold room for a farm or market stall, or temporary cooling for events and seasonal stock. A reefer gives you that without building a cold room, and you can move it later.`,
        ],
      },
      {
        heading: `Reefer container prices: current starting prices`,
        paragraphs: [
          `These are the current starting prices for the refrigerated containers we sell. They are the price of the container itself, before delivery and sales tax. Prices differ by size, age and unit specification, so ask us which unit suits your use.`,
        ],
        table: {
          caption: `Refrigerated container starting prices`,
          headers: ['Model', 'Size', 'Condition', 'Starting price'],
          rows: [
            ['[10ft refrigerated container](/products/10ft-refrigerated-shipping-container/)', '10ft', 'Used', price('10ft-refrigerated-shipping-container')],
            ['[20ft refrigerated container](/products/20ft-refrigerated-container/)', '20ft', 'Used', price('20ft-refrigerated-container')],
            ['[20ft refrigerated container, Unit A](/products/20ft-refrigerated-container-unit-a/)', '20ft', 'New', price('20ft-refrigerated-container-unit-a')],
            ['[20ft refrigerated container, Unit B](/products/20ft-refrigerated-container-unit-b/)', '20ft', 'New', price('20ft-refrigerated-container-unit-b')],
            ['[40ft refrigerated container](/products/40ft-refrigerated-shipping-container/)', '40ft', 'New', price('40ft-refrigerated-shipping-container')],
          ],
        },
        quoteAfter: true,
      },
      {
        heading: `Which size of refrigerated container do you need?`,
        paragraphs: [`Pick the size by how much you store and how much room your site has:`],
        bulletPoints: [
          `**10ft:** a small cold room for a shop, cafe or market stall. It fits tight sites.`,
          `**20ft:** the most popular size for restaurants, farms and caterers. It holds pallets or racking and is easier to deliver than a 40ft.`,
          `**40ft reefer container:** a 40 feet reefer container gives the most cold space in one unit, for wholesalers, farms and larger operations. It needs a long, clear approach.`,
        ],
        image: img(REEFER, '1', `Rows of stacked refrigerated containers showing the round cooling unit fitted to each end wall`, `The cooling unit on the end wall is what separates a reefer from a standard container.`),
      },
      {
        heading: `Power and site needs for a reefer container`,
        paragraphs: [
          `A reefer is not a passive box. Its refrigeration unit needs a suitable electrical supply on site, and our product pages say so. Before you buy, confirm the power requirement for the unit you choose, and arrange for it to be installed or available at the spot where the container will stand.`,
          `The container also needs firm, level, well-drained ground and a clear route for the truck. The [delivery and site prep guide](/guides/shipping-container-delivery-and-site-prep/) covers the access and pad checklist. If you only need dry storage, a [metal storage container](/guides/metal-storage-containers/) costs far less.`,
        ],
      },
      {
        heading: `How much does delivery add to a reefer container?`,
        paragraphs: [
          `A refrigerated container is delivered by truck from our Houston, TX yard, and the delivery price depends on your state. These are examples of the delivery price per container. Your quote confirms the exact delivery cost for your ZIP code:`,
        ],
        table: {
          caption: `Example delivery prices per container`,
          headers: ['Delivery state', 'Delivery price'],
          rows: ['TX', 'OK', 'GA', 'IL', 'NY', 'CA'].map((c) => [US_STATES[c], delivery(c)]),
        },
        image: img(REEFER, '2', `Silver semi truck with a long refrigerated trailer parked on a paved lot`, `Reefer containers travel by truck like any other container, so access to your site matters.`),
      },
      {
        heading: `How to buy a reefer container with a free quote`,
        paragraphs: [`You can start without a phone call. The steps are short:`],
        bulletPoints: [
          `**Pick your container** from the table above or browse [shipping containers for sale](/shipping-containers-for-sale/).`,
          `**Request your free quote** with the button on this page or on the product page. Tell us your delivery ZIP code, the size and what you will store.`,
          `**We reply with your delivered total,** usually within one business day: the container price, the delivery cost for your ZIP code, the power requirement and sales tax.`,
          `**Approve the quote and pay** by bank wire / ACH, Zelle or cryptocurrency. We schedule delivery as soon as payment is received.`,
        ],
        quoteAfter: true,
      },
      {
        heading: `What to check before you buy a refrigerated container`,
        paragraphs: [
          `Ask for photos of the exact unit and confirm in writing that the refrigeration unit is included and working. Check the condition of the door seals, the floor and the walls, because a damaged seal lets cold air escape. Used units show their age, so compare the grade and condition with the [used container checklist](/guides/buying-a-used-shipping-container-checklist/). Our containers include a delivery inspection right and a structural weather-tightness warranty, set out on the [shipping and returns page](/shipping-returns/).`,
        ],
      },
      {
        heading: `What do buyers use a reefer container for?`,
        paragraphs: [`The most common uses are:`],
        bulletPoints: [
          `**Restaurant, cafe and shop cold storage** when the kitchen cold room is full.`,
          `**Farm and market cold rooms** for produce, dairy and meat.`,
          `**Events and seasonal stock,** where you need cold space for a few months.`,
        ],
      },
      {
        heading: `Sales tax, payment and what happens next`,
        paragraphs: [
          `Prices on the site do not include sales tax. Tax is calculated from your delivery ZIP code and added to the quote and payment details we email you. The full policy is on the [shipping and returns page](/shipping-returns/). A member of our sales team will reply from our sales address, usually within one business day.`,
        ],
      },
    ],
    featuredProducts: ['20ft-refrigerated-container', '40ft-refrigerated-shipping-container', '10ft-refrigerated-shipping-container', '20ft-refrigerated-container-unit-a'],
    leadModel: 'reefer container',
    faqs: [
      {
        question: `How much does a reefer container cost?`,
        answer: `Our refrigerated containers start at ${price('10ft-refrigerated-shipping-container')} for a used 10ft, ${price('20ft-refrigerated-container-unit-b')} for a new 20ft and ${price('40ft-refrigerated-shipping-container')} for a new 40ft. Delivery and sales tax are added in your quote.`,
      },
      {
        question: `Does a reefer container need power?`,
        answer: `Yes. The refrigeration unit needs a suitable electrical supply on site. Confirm the requirement for the unit you choose in your quote.`,
      },
      {
        question: `What size reefer container should I buy?`,
        answer: `A 10ft suits a small shop or stall, a 20ft suits most restaurants and farms, and a 40ft suits wholesalers and larger operations. Choose the size your site can accept.`,
      },
      {
        question: `Is a reefer container the same as a refrigerated container?`,
        answer: `Yes. Reefer is short for refrigerated. It is a shipping container with insulated walls and a built-in refrigeration unit.`,
      },
      {
        question: `How do I get an exact price for my address?`,
        answer: `Request a free quote with your ZIP code and the size you want. We reply with the price, delivery and total, usually within one business day.`,
      },
    ],
    relatedCategories: ['/shipping-containers-for-sale/', '/storage-containers-for-sale/', '/40ft-shipping-containers-for-sale/', '/20ft-shipping-containers-for-sale/'],
    relatedGuides: ['/guides/metal-storage-containers/', '/guides/20-foot-shipping-container-for-sale/', '/guides/40-foot-shipping-container-for-sale/'],
  },

  // ------------------------------------------------------------------ 27. TWO STORY HOMES (commercial)
  {
    slug: TWO_STORY,
    path: `/guides/${TWO_STORY}/`,
    category: 'buying-delivery',
    navLabel: 'Two Story Container Homes',
    h1: 'Two Story Shipping Container Homes: Prices, Layouts and How to Buy',
    title: 'Two Story Shipping Container Homes: Prices & Options',
    metaDescription:
      'Compare two story shipping container homes: real starting prices, how stacking works, what to budget on top and how to get a free delivered quote.',
    primaryKeyword: 'two story shipping container homes',
    keywordMetrics: '720 / KD 3',
    supportingKeywords: ['2 story container home', '2 story shipping container home'],
    publishedDate: '2026-12-19',
    updatedDate: '2026-12-19',
    summary: `Two story shipping container homes stack living space on a small footprint, with bedrooms above and living areas below. This guide compares real starting prices for the two story homes we sell, explains how stacking and stairs work, covers what to budget on top of the home price, and shows how to get a free delivered quote.`,
    heroImage: img(TWO_STORY, 'hero', 'Modern two-storey house with dark metal cladding, timber panels and large windows next to a traditional house'),
    keyTakeaways: [
      `A two story container home puts more living space on a smaller plot. Our two story homes start at ${price('2-story-shipping-container-home-with-rooftop-deck')} for a home with a rooftop deck and ${price('4-bedroom-2-story-luxury-modular-container-home-villa')} for a 4 bedroom modular home.`,
      `Stacking containers needs engineered connections and a stronger foundation than a single-level home.`,
      `Each home is built to order and ready to ship ${BUILD_DAYS.min} to ${BUILD_DAYS.max} days after payment, plus delivery time.`,
      `Request a free delivered quote with your ZIP code and we confirm the price, inclusions and timing.`,
    ],
    sections: [
      {
        heading: `Why choose a two story shipping container home?`,
        paragraphs: [
          `Buyers who search for two story shipping container homes usually have a small or expensive plot, or want views from an upper floor. Stacking a second level gives you far more living space on the same footprint. Bedrooms can sit upstairs away from the living area, and an upper level often brings a balcony or a rooftop deck.`,
          `The trade-offs are real. A two story home needs stairs, a stronger foundation and more careful engineering than a single-level home, and local rules on height and setbacks matter more. The sections below cover what to expect and what to ask. For layout ideas first, see the [container home ideas guide](/guides/shipping-container-home-ideas/).`,
        ],
      },
      {
        heading: `Two story container home prices`,
        paragraphs: [
          `These are the current starting prices for the two story and duplex homes we sell, with a single-level home for comparison. They are the depot price of the home itself. Delivery is quoted for your ZIP code, and the exact specification is confirmed with you before you buy.`,
        ],
        table: {
          caption: `Two story container home starting prices`,
          headers: ['Home', 'Layout', 'Starting price'],
          rows: [
            ['[2-story home with rooftop deck](/products/2-story-shipping-container-home-with-rooftop-deck/)', 'Two storey, rooftop deck', price('2-story-shipping-container-home-with-rooftop-deck')],
            ['[4 bedroom 2-story modular home](/products/4-bedroom-2-story-luxury-modular-container-home-villa/)', 'Two storey, 4 bedroom', price('4-bedroom-2-story-luxury-modular-container-home-villa')],
            ['[Luxury 1BHK duplex, outdoor deck](/products/luxury-1bhk-duplex-container-home-with-spacious-outdoor-deck/)', 'Duplex, deck', price('luxury-1bhk-duplex-container-home-with-spacious-outdoor-deck')],
            ['[40ft luxury prefab modern home](/products/40ft-luxury-good-quality-prefab-modern-container-home/)', 'Single level, for comparison', price('40ft-luxury-good-quality-prefab-modern-container-home')],
          ],
        },
        quoteAfter: true,
      },
      {
        heading: `How do two story container homes work?`,
        paragraphs: [
          `A two story container home is built from containers placed side by side on the ground floor, with more containers stacked on top. Steel corner castings are connected with engineered fixings, and openings are cut and reinforced so the structure stays strong. Stairs, inside or outside, connect the levels.`,
          `Designs vary. Some homes stack the upper containers directly over the lower ones. Others offset the upper level to create a covered porch or a cantilevered room. Some add a rooftop deck over the top. Each choice changes the engineering and the cost, so we confirm the specification with you before you buy.`,
        ],
        image: img(TWO_STORY, '1', `Modern two-storey house with glass balconies and large sliding windows opening onto a lawn`, `Stacked levels give you more living space and an upper balcony on the same footprint.`),
      },
      {
        heading: `What to budget on top of the home price`,
        paragraphs: [`A two story home needs more groundwork than a single-level one. Budget for:`],
        bulletPoints: [
          `**Delivery.** Homes are quoted for your ZIP code.`,
          `**A stronger foundation.** Stacked units load the base more heavily. See the [foundation guide](/guides/shipping-container-home-foundations/).`,
          `**Utilities.** Water, power and sewer or septic connections.`,
          `**Permits and approvals.** Height limits, setbacks and engineering requirements vary by state and county. See [permits by state](/guides/shipping-container-permits-by-state/).`,
          `**Sales tax.** Calculated from your delivery ZIP code.`,
        ],
      },
      {
        heading: `Stairs, layout and rooftop decks`,
        paragraphs: [
          `Stairs take space, so plan them early. Inside stairs use part of the floor on both levels, while outside stairs free up the interior but add a covered or open stair structure to the exterior. Because a container is about 7 feet 8 inches wide inside, a long, narrow plan works best, with living areas below and bedrooms above.`,
          `A rooftop deck is a popular addition to a two story home, because the roof of the top container becomes outdoor living space with views. It needs a railing, a safe stair or hatch and a roof structure that is designed for the load. Ask whether the home you choose already includes it, as our 2-story home with rooftop deck does.`,
        ],
      },
      {
        heading: `Questions to ask before you buy a two story container home`,
        paragraphs: [`Ask the seller to confirm in writing:`],
        bulletPoints: [
          `How the upper containers are connected to the lower ones, and what foundation the design needs.`,
          `Where the stairs go and how much floor area they use.`,
          `What insulation, windows and finishes are included on each level.`,
          `The build time, the delivery plan for your site and what warranty applies. Ours is set out on the [shipping and returns page](/shipping-returns/).`,
        ],
      },
      {
        heading: `Single level or two story?`,
        paragraphs: [
          `A single-level home is simpler and often cheaper to place, and it suits a wide plot. A two story home suits a narrow or small plot and gives you separate floors. If your plot is generous and your budget is tight, compare with a [prefabricated container home](/guides/prefabricated-shipping-container-homes/). If you want a high-end finish, the [luxury container homes guide](/guides/luxury-container-homes/) shows what raises the price.`,
        ],
        image: img(TWO_STORY, '2', `Modern two-storey house with a glass balcony and a rooftop terrace above a stone base`, `Check height limits and setbacks with your local planning office before you choose a two story layout.`),
      },
      {
        heading: `How long does a two story container home take?`,
        paragraphs: [
          `Each of our homes is built to order. It is ready to ship ${BUILD_DAYS.min} to ${BUILD_DAYS.max} days after payment, plus delivery time to your site. Use that time to prepare the foundation and utilities so the home can be placed as soon as it arrives. We confirm the delivery plan for your site in your quote.`,
        ],
      },
      {
        heading: `How to buy a two story container home with a free quote`,
        paragraphs: [`Buying is simple, and we confirm the details with you first:`],
        bulletPoints: [
          `**Pick your home** from the table above or browse [container homes for sale](/shipping-container-homes-for-sale/).`,
          `**Request a free delivered quote** with your ZIP code. We confirm the price, inclusions, build time and delivery in writing.`,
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
    featuredProducts: ['2-story-shipping-container-home-with-rooftop-deck', '4-bedroom-2-story-luxury-modular-container-home-villa', 'luxury-1bhk-duplex-container-home-with-spacious-outdoor-deck', '40ft-luxury-good-quality-prefab-modern-container-home'],
    leadModel: 'two story container home',
    faqs: [
      {
        question: `How much do two story container homes cost?`,
        answer: `Our two story homes start at ${price('2-story-shipping-container-home-with-rooftop-deck')} for a home with a rooftop deck and ${price('4-bedroom-2-story-luxury-modular-container-home-villa')} for a 4 bedroom modular home. Delivery, a foundation, utilities and permits are extra.`,
      },
      {
        question: `Are two story container homes strong enough?`,
        answer: `Yes, when they are engineered properly. Stacked containers are joined at the steel corner castings with engineered fixings, and the foundation must carry the extra load.`,
      },
      {
        question: `Do I need a permit for a two story container home?`,
        answer: `Almost always. Height limits, setbacks and engineering requirements differ by state and county, so check with your local planning office before you buy.`,
      },
      {
        question: `How long does a two story container home take to build?`,
        answer: `Each home is built to order and ready to ship ${BUILD_DAYS.min} to ${BUILD_DAYS.max} days after payment, plus delivery time to your site.`,
      },
      {
        question: `How do I get an exact price for my address?`,
        answer: `Request a free quote with your ZIP code and the home you want. We reply with the price, inclusions, build time and delivery, usually within one business day.`,
      },
    ],
    relatedCategories: ['/shipping-container-homes-for-sale/', '/prefab-shipping-container-homes/', '/tiny-house-container-homes/', '/shipping-containers-for-sale/'],
    relatedGuides: ['/guides/shipping-container-home-ideas/', '/guides/prefabricated-shipping-container-homes/', '/guides/luxury-container-homes/'],
  },
];
