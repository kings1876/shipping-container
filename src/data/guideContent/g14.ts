import { GuidePageData } from '../../types/seo';
import { BUILD_DAYS } from '../../lib/leadTime';
import { img, price } from './helpers';

const OFFICE = 'container-office-for-sale';
const CONTEMPORARY = 'contemporary-shipping-container-homes';

export const GUIDES_GROUP_14: GuidePageData[] = [
  // ------------------------------------------------------------------ 30. CONTAINER OFFICE (transactional)
  {
    slug: OFFICE,
    path: `/guides/${OFFICE}/`,
    category: 'buying-delivery',
    navLabel: 'Container Offices for Sale',
    h1: 'Container Office for Sale: Sizes, Prices and How to Buy',
    title: 'Container Office for Sale: Sizes, Prices & Free Quote',
    metaDescription:
      'Buying a container office? Compare 7ft to 30ft portable and mobile offices, current prices, what is included, site needs and get a free delivered quote.',
    primaryKeyword: 'container office for sale',
    keywordMetrics: '1,000 / KD 0',
    supportingKeywords: ['mobile office for sale', 'office container for sale'],
    publishedDate: '2026-12-23',
    updatedDate: '2026-12-23',
    summary: `A container office is a steel shipping container fitted out as a ready-to-work space, with insulated walls, windows and lighting. This guide compares the portable and mobile offices we sell from a 7ft pod to a finished 20ft office, shows current prices, explains what is included and what your site needs, and shows how to get a free delivered quote.`,
    heroImage: img(OFFICE, 'hero', 'White modular site office cabin beside stacked timber on a building site'),
    keyTakeaways: [
      `A container office is a steel container fitted out as a workspace, delivered as one unit and ready to place on your site.`,
      `Our portable and mobile offices start at ${price('self-assembly-site-offices-10ft-3-3m-x-2-3m')} for a 10ft self-assembly site office and ${price('20ft-shipping-container-mobile-office')} for a 20ft mobile office. A finished 20ft office with HVAC, power and lighting starts at ${price('20ft-container-office')}.`,
      `Most of our offices are built to order, and we confirm the build time in your quote.`,
      `Prepare a level base and a power supply, and check local rules. Request a free delivered quote with your ZIP code.`,
    ],
    sections: [
      {
        heading: `What is a container office?`,
        paragraphs: [
          `A container office is a shipping container, or a unit built to the same steel standard, fitted out as a workspace. Our listings include insulated walls, windows, lighting and, on many models, air conditioning. The unit is built in a factory and delivered in one piece, so you get a secure, weatherproof office without a long on-site build. Buyers also call it a mobile office, a portable office, an office container or a site office.`,
          `People who search for a container office for sale usually want one of four things: a site office for a job, a backyard office to work from home, extra space for a business that has outgrown its premises, or a small shop or reception. The sections below show real prices and how to choose.`,
        ],
      },
      {
        heading: `Container office prices: current starting prices`,
        paragraphs: [
          `These are the current starting prices for the container offices we sell. They are the price of the office itself. Delivery is quoted for your ZIP code, and the exact specification is confirmed with you before you buy.`,
        ],
        table: {
          caption: `Container office starting prices`,
          headers: ['Office', 'Size', 'Starting price'],
          rows: [
            ['[Self-assembly site office](/products/self-assembly-site-offices-10ft-3-3m-x-2-3m/)', '10ft', price('self-assembly-site-offices-10ft-3-3m-x-2-3m')],
            ['[7ft x 7ft container office pod](/products/7ft-x-7ft-shipping-container-office/)', '7ft', price('7ft-x-7ft-shipping-container-office')],
            ['[15ft ModiBox office](/products/15ft-modibox-office/)', '15ft', price('15ft-modibox-office')],
            ['[20ft shipping container mobile office](/products/20ft-shipping-container-mobile-office/)', '20ft', price('20ft-shipping-container-mobile-office')],
            ['[20ft ModiBox office](/products/20ft-modibox-office/)', '20ft', price('20ft-modibox-office')],
            ['[20ft mobile office container](/products/20ft-mobile-office-container/)', '20ft', price('20ft-mobile-office-container')],
            ['[Modified 20ft office with glass door and AC](/products/modified-20ft-container-office-with-glass-door-and-ac/)', '20ft', price('modified-20ft-container-office-with-glass-door-and-ac')],
            ['[20ft prefab container office](/products/20ft-prefab-container-office/)', '20ft', price('20ft-prefab-container-office')],
            ['[20ft container office, finished](/products/20ft-container-office/)', '20ft', price('20ft-container-office')],
          ],
        },
        quoteAfter: true,
      },
      {
        heading: `Which size of mobile office do you need?`,
        paragraphs: [`Pick the size by how many people will work there and what else it must hold:`],
        bulletPoints: [
          `**7ft to 10ft:** a one-person pod or a small site office. Fits tight spaces and is the lowest-priced way to get started.`,
          `**15ft:** a backyard office for one or two people, with room for a desk and storage.`,
          `**20ft:** the most popular size. It fits a small team, or a desk area plus a meeting space or storage. The [20 foot container guide](/guides/20-foot-shipping-container-for-sale/) covers the shell in detail.`,
          `**30ft:** a larger office or a split layout, such as an office and a store room.`,
        ],
        image: img(OFFICE, '1', `Bright home office with a wooden desk, a chair and two tall windows`, `A well-lit workspace is the point of a container office, so check the windows and lighting of each model.`),
      },
      {
        heading: `What is included in a container office?`,
        paragraphs: [
          `Inclusions vary by model, so read the product page and confirm in writing. Across the range our listings include insulated steel shells, windows and lighting, and many include air conditioning. Some models have extra height, a glass door or off-grid options. A finished office, such as our 20ft container office, is listed with HVAC, power and lighting. Plan for a furniture and storage budget of your own.`,
          `Whichever model you choose, ask us to confirm the electrical requirement and what the air conditioning needs, so your power supply is ready on delivery day.`,
        ],
      },
      {
        heading: `What your site needs for a mobile office`,
        paragraphs: [`Prepare these before delivery:`],
        bulletPoints: [
          `**A level, firm base.** Gravel, concrete blocks or a slab keep the office dry and the doors working.`,
          `**Power.** An office needs an electrical supply for lighting and air conditioning. Confirm the requirement for your model.`,
          `**Truck access.** A clear route and room to unload. The [delivery and site prep guide](/guides/shipping-container-delivery-and-site-prep/) has the full checklist.`,
          `**Permits.** Many places regulate offices and accessory buildings. Check with your local planning office first. See [permits by state](/guides/shipping-container-permits-by-state/).`,
        ],
        image: img(OFFICE, '2', `Corrugated white portable office cabin with steps standing on gravel among trees`, `A portable office sits on level ground with power connected before staff move in.`),
      },
      {
        heading: `How long does a container office take?`,
        paragraphs: [
          `Most of our offices are built to order. Our catalog offices are ready to ship ${BUILD_DAYS.min} to ${BUILD_DAYS.max} days after payment, plus delivery time to your site, and we confirm the exact timing in your quote. Use that time to prepare the base and the power supply.`,
        ],
      },
      {
        heading: `How to buy a container office with a free quote`,
        paragraphs: [`You can start without a phone call. The steps are short:`],
        bulletPoints: [
          `**Pick your office** from the table above or browse [container offices](/shipping-container-offices/).`,
          `**Request your free quote** with the button on this page or on the product page. Tell us your delivery ZIP code, the size and how you will use it.`,
          `**We reply with your delivered total,** usually within one business day: the price, the delivery cost for your ZIP code and sales tax.`,
          `**Approve the quote and pay** by bank wire / ACH, Zelle or cryptocurrency. We schedule delivery as soon as payment is received.`,
        ],
        quoteAfter: true,
      },
      {
        heading: `Container office or a plain storage container?`,
        paragraphs: [
          `A plain container is the cheapest shell, but you must insulate, fit out and wire it yourself. A container office arrives ready to work in. If you only need dry storage on a site, see our [metal storage containers guide](/guides/metal-storage-containers/). If you want a home or cabin, see [container homes for sale](/shipping-container-homes-for-sale/).`,
        ],
      },
      {
        heading: `Sales tax, payment and what happens next`,
        paragraphs: [
          `Prices on the site do not include sales tax. Tax is calculated from your delivery ZIP code and added to the quote and payment details we email you. The full policy is on the [shipping and returns page](/shipping-returns/). A member of our sales team will reply from our sales address, usually within one business day.`,
        ],
      },
    ],
    featuredProducts: ['20ft-shipping-container-mobile-office', '20ft-container-office', '20ft-modibox-office', '15ft-modibox-office'],
    leadModel: 'container office',
    faqs: [
      {
        question: `How much does a container office cost?`,
        answer: `Our offices start at ${price('self-assembly-site-offices-10ft-3-3m-x-2-3m')} for a 10ft self-assembly site office and ${price('20ft-shipping-container-mobile-office')} for a 20ft mobile office. A finished 20ft office with HVAC, power and lighting starts at ${price('20ft-container-office')}. Delivery and sales tax are added in your quote.`,
      },
      {
        question: `What is the difference between a mobile office and a container office?`,
        answer: `They are the same idea: an insulated steel unit fitted out as a workspace and delivered in one piece. Mobile and portable describe how easily it can be moved to another site.`,
      },
      {
        question: `Does a container office need power?`,
        answer: `Yes. Lighting and air conditioning need an electrical supply. Confirm the requirement for your model in your quote.`,
      },
      {
        question: `Do I need a permit for a container office?`,
        answer: `Often yes, because many places regulate offices and accessory buildings. Check with your local planning office before you buy.`,
      },
      {
        question: `How do I get an exact price for my address?`,
        answer: `Request a free quote with your ZIP code and the office you want. We reply with the price, delivery and total, usually within one business day.`,
      },
    ],
    relatedCategories: ['/shipping-container-offices/', '/shipping-containers-for-sale/', '/20ft-shipping-containers-for-sale/', '/storage-containers-for-sale/'],
    relatedGuides: ['/guides/20-foot-shipping-container-for-sale/', '/guides/metal-storage-containers/', '/guides/shipping-container-delivery-and-site-prep/'],
  },

  // ------------------------------------------------------------------ 31. CONTEMPORARY HOMES (commercial)
  {
    slug: CONTEMPORARY,
    path: `/guides/${CONTEMPORARY}/`,
    category: 'buying-delivery',
    navLabel: 'Contemporary Container Homes',
    h1: 'Contemporary Shipping Container Homes: Cool Designs, Prices and How to Buy',
    title: 'Contemporary Shipping Container Homes: Designs & Prices',
    metaDescription:
      'Browse contemporary shipping container homes with real starting prices: modern single-storey, villa and rooftop deck designs, what to check and how to get a quote.',
    primaryKeyword: 'contemporary shipping container homes',
    keywordMetrics: '260 / KD 16',
    supportingKeywords: ['cool shipping container homes', 'awesome shipping container homes'],
    publishedDate: '2026-12-23',
    updatedDate: '2026-12-23',
    summary: `Contemporary shipping container homes pair clean steel lines with large windows, decks and rooftop terraces. This guide shows the cool designs behind the style, matches each look to a home we sell with its real starting price, explains what to check before you buy, and shows how to get a free delivered quote.`,
    heroImage: img(CONTEMPORARY, 'hero', 'Contemporary black-clad house with a long glowing window wall in a snowy mountain landscape'),
    keyTakeaways: [
      `Contemporary container homes use large windows, decks and rooftop terraces on a clean steel shape. Our modern designs start at ${price('40ft-luxury-good-quality-prefab-modern-container-home')} for a 40ft prefab modern home.`,
      `Design-led homes range up to ${price('luxury-3-bedroom-prefabricated-modular-container-home-villa')} for a luxury 3 bedroom villa, so match the look to your budget.`,
      `Each home is built to order and ready to ship ${BUILD_DAYS.min} to ${BUILD_DAYS.max} days after payment, plus delivery time.`,
      `Request a free delivered quote with your ZIP code and we confirm the price, inclusions and timing.`,
    ],
    sections: [
      {
        heading: `What makes a container home contemporary?`,
        paragraphs: [
          `Contemporary shipping container homes keep the strong, simple geometry of the steel box and add the features people expect from a modern house: big windows that flood the rooms with light, covered decks and balconies, flat or single-slope roofs, and clean cladding in dark, natural or bright colours. The result looks designed rather than improvised, which is why so many buyers describe these homes as cool or awesome shipping container homes.`,
          `The style is a design choice, not a different kind of container. The same steel box can be a plain site cabin or a striking home, depending on the windows, the finish and the layout. Below are the looks that work, matched to real homes we sell.`,
        ],
      },
      {
        heading: `Cool container home designs and their prices`,
        paragraphs: [
          `These are the design-led homes we sell, with current starting prices. They are the depot price of the home itself. Delivery is quoted for your ZIP code, and the exact specification is confirmed with you before you buy.`,
        ],
        table: {
          caption: `Contemporary container home starting prices`,
          headers: ['Design', 'Look', 'Starting price'],
          rows: [
            ['[40ft luxury prefab modern home](/products/40ft-luxury-good-quality-prefab-modern-container-home/)', 'Compact modern prefab', price('40ft-luxury-good-quality-prefab-modern-container-home')],
            ['[40ft ready made villa design house](/products/40ft-ready-made-villa-design-container-house/)', 'Villa style, deck, large windows', price('40ft-ready-made-villa-design-container-house')],
            ['[2-story home with rooftop deck](/products/2-story-shipping-container-home-with-rooftop-deck/)', 'Two storey, rooftop deck', price('2-story-shipping-container-home-with-rooftop-deck')],
            ['[Luxury 1 bedroom tiny home, rooftop deck](/products/luxury-1-bedroom-tiny-home-with-rooftop-deck/)', 'Tiny home, rooftop deck', price('luxury-1-bedroom-tiny-home-with-rooftop-deck')],
            ['[Modern single-storey house with deck](/products/modern-single-storey-container-house-with-spacious-deck/)', 'Single storey, spacious deck', price('modern-single-storey-container-house-with-spacious-deck')],
            ['[Luxury 3 bedroom modular villa](/products/luxury-3-bedroom-prefabricated-modular-container-home-villa/)', 'Multi-container villa', price('luxury-3-bedroom-prefabricated-modular-container-home-villa')],
          ],
        },
        quoteAfter: true,
      },
      {
        heading: `The contemporary looks that work`,
        paragraphs: [`Most contemporary container homes use one of these approaches:`],
        bulletPoints: [
          `**Single storey with a deck.** A long, low shape with a covered deck. It is simple to place and gives you indoor and outdoor living on one level.`,
          `**Stacked and offset.** A second level, sometimes offset to create a porch or overhang. See [two story shipping container homes](/guides/two-story-shipping-container-homes/).`,
          `**Rooftop terrace.** The roof of the top container becomes an outdoor room with views.`,
          `**Villa layouts.** Several modules joined into one larger home. See [luxury container homes](/guides/luxury-container-homes/).`,
        ],
        image: img(CONTEMPORARY, '1', `Tall modern timber and glass cabin with a sloping roof standing in a grassy meadow`, `Large glass openings and a clean, simple roofline are the signature of a contemporary design.`),
      },
      {
        heading: `Cladding, colour and finishes`,
        paragraphs: [
          `The finish does most of the work in a contemporary container home. Dark cladding gives a sharp, modern look. Warm timber panels soften the steel, and a bright colour makes a bold statement. Large windows are the other defining feature: they bring in light and views, but they also affect heating and cooling, so ask what glazing and insulation each model has.`,
          `Think about the setting too. A home in a hot climate benefits from shade, a deck roof or a lighter colour, while a home in a cold climate needs good insulation around the glass. A well-chosen finish looks striking and keeps the home comfortable, so it is worth discussing before the build starts.`,
        ],
      },
      {
        heading: `What to check before you buy a design-led home`,
        paragraphs: [`A striking home still has to work. Ask the seller to confirm in writing:`],
        bulletPoints: [
          `What is included: kitchen, bathroom, flooring, windows, doors and fittings.`,
          `The insulation and glazing, and whether they suit your climate.`,
          `Whether off grid options are included. Our modern single-storey house lists them, so ask exactly what they cover.`,
          `The build time, the delivery plan for your site and the warranty. Ours is set out on the [shipping and returns page](/shipping-returns/).`,
        ],
      },
      {
        heading: `What the home price does not include`,
        paragraphs: [`The price of a contemporary container home is not the whole project. Budget for these on top:`],
        bulletPoints: [
          `**Delivery.** Homes are quoted for your ZIP code.`,
          `**A foundation.** The home needs a level, engineered base. See the [foundation guide](/guides/shipping-container-home-foundations/).`,
          `**Utilities.** Water, power and sewer or septic connections.`,
          `**Permits and approvals.** Rules vary by state and county. See [permits by state](/guides/shipping-container-permits-by-state/).`,
          `**Sales tax.** Calculated from your delivery ZIP code.`,
        ],
        image: img(CONTEMPORARY, '2', `Contemporary cabin lit at night with a timber deck and large glass walls`, `Decks and glazing differ by model, so confirm the specification of the home you choose.`),
      },
      {
        heading: `How long does a contemporary container home take?`,
        paragraphs: [
          `Each of our homes is built to order. It is ready to ship ${BUILD_DAYS.min} to ${BUILD_DAYS.max} days after payment, plus delivery time to your site. Use that time to prepare the foundation and utilities so the home can be placed as soon as it arrives.`,
        ],
      },
      {
        heading: `Looking for more ideas or a different budget?`,
        paragraphs: [
          `For layouts, exteriors and interiors, see the [container home ideas guide](/guides/shipping-container-home-ideas/) and the [home plans guide](/guides/shipping-container-home-plans/). If you want an entry price, look at [prefabricated container homes](/guides/prefabricated-shipping-container-homes/) or [custom container homes](/guides/custom-shipping-container-homes/).`,
        ],
      },
      {
        heading: `How to buy a contemporary container home with a free quote`,
        paragraphs: [`Buying is simple, and we confirm the details with you first:`],
        bulletPoints: [
          `**Pick your design** from the table above or browse [container homes for sale](/shipping-container-homes-for-sale/).`,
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
    featuredProducts: ['40ft-luxury-good-quality-prefab-modern-container-home', '40ft-ready-made-villa-design-container-house', '2-story-shipping-container-home-with-rooftop-deck', 'modern-single-storey-container-house-with-spacious-deck'],
    leadModel: 'contemporary container home',
    faqs: [
      {
        question: `How much do contemporary shipping container homes cost?`,
        answer: `Our design-led homes start at ${price('40ft-luxury-good-quality-prefab-modern-container-home')} for a 40ft prefab modern home, ${price('2-story-shipping-container-home-with-rooftop-deck')} for a two story home with a rooftop deck and ${price('luxury-3-bedroom-prefabricated-modular-container-home-villa')} for a luxury 3 bedroom villa. Delivery, a foundation, utilities and permits are extra.`,
      },
      {
        question: `What makes a container home look contemporary?`,
        answer: `Large windows, covered decks or rooftop terraces, flat or single-slope roofs and clean cladding. The finish and layout matter more than the container itself.`,
      },
      {
        question: `Can I get a contemporary container home with off grid options?`,
        answer: `Our modern single-storey container house lists off grid options. Ask exactly what is included for power, water and waste, and check local rules.`,
      },
      {
        question: `How long does a contemporary container home take to build?`,
        answer: `Each home is built to order and ready to ship ${BUILD_DAYS.min} to ${BUILD_DAYS.max} days after payment, plus delivery time to your site.`,
      },
      {
        question: `How do I get an exact price for my address?`,
        answer: `Request a free quote with your ZIP code and the home you want. We reply with the price, inclusions, build time and delivery, usually within one business day.`,
      },
    ],
    relatedCategories: ['/shipping-container-homes-for-sale/', '/prefab-shipping-container-homes/', '/tiny-house-container-homes/', '/shipping-containers-for-sale/'],
    relatedGuides: ['/guides/shipping-container-home-ideas/', '/guides/luxury-container-homes/', '/guides/two-story-shipping-container-homes/'],
  },
];
