import { GuidePageData } from '../../types/seo';
import { DELIVERY_RATES, US_STATES } from '../deliveryRates';
import { BUILD_DAYS } from '../../lib/leadTime';
import { SIZES } from '../sizes';
import { img, price } from './helpers';

const METAL = 'metal-storage-containers';
const PREFAB = 'prefabricated-shipping-container-homes';
const delivery = (code: string) => (DELIVERY_RATES[code] === 0 ? 'Free' : `$${DELIVERY_RATES[code].toLocaleString('en-US')}`);

export const GUIDES_GROUP_10: GuidePageData[] = [
  // ------------------------------------------------------------------ 22. METAL STORAGE CONTAINERS (transactional)
  {
    slug: METAL,
    path: `/guides/${METAL}/`,
    category: 'buying-delivery',
    navLabel: 'Metal Storage Containers',
    h1: 'Metal Storage Containers for Sale: Sizes, Prices and How to Buy',
    title: 'Metal Storage Containers for Sale: Sizes & Prices',
    metaDescription:
      'Buying metal storage containers? Compare 10ft, 20ft and 40ft steel storage containers, current prices, delivery cost by state and how to get a free quote.',
    primaryKeyword: 'metal storage containers',
    keywordMetrics: '2,900 / KD 0',
    supportingKeywords: ['storage shipping container for sale', 'shipping and storage containers for sale'],
    publishedDate: '2026-12-17',
    updatedDate: '2026-12-17',
    summary: `Metal storage containers are steel shipping containers sold as secure, weatherproof storage for tools, equipment, stock and household goods. This guide compares the 10ft, 20ft and 40ft sizes, shows current prices, explains which size fits each job, lists what delivery adds by state, and shows how to get a free quote.`,
    heroImage: img(METAL, 'hero', 'Stacked red, grey and green steel shipping containers in a container yard'),
    keyTakeaways: [
      `A metal storage container is a steel box with a locking door that keeps tools, stock and equipment dry and secure on your own land.`,
      `Ready-made storage containers start at ${price('10ft-storage-container')} for a 10ft, ${price('20ft-storage-container')} for a 20ft and ${price('40ft-storage-container')} for a 40ft.`,
      `Pick the size by what you store: a 10ft for tools, a 20ft for most homes and small businesses, a 40ft for large stock or vehicles.`,
      `Delivery is priced by state and is free to Texas. Request a free delivered quote with your ZIP code and we reply with your exact total.`,
    ],
    sections: [
      {
        heading: `What are metal storage containers?`,
        paragraphs: [
          `When buyers search for metal storage containers they are usually looking for a strong, lockable store that will not rot, warp or blow over like a timber or plastic shed. A metal storage container is a steel shipping container sold for storage. It has welded steel walls, a steel floor frame, a weather-sealed roof and heavy locking doors, and it sits on your own land as a secure outbuilding.`,
          `Every storage shipping container for sale in the US follows the same standard sizes, so you can compare them easily. The table below shows the three most popular. For all sizes, see the [container size guide](/guides/shipping-container-sizes/), or browse every model in our [steel storage containers for sale](/storage-containers-for-sale/).`,
        ],
        table: {
          caption: `Metal storage container sizes`,
          headers: ['Measure', '10ft', '20ft', '40ft'],
          rows: [
            ['Outside length × width × height', SIZES['10'].extDimensions, SIZES['20'].extDimensions, SIZES['40'].extDimensions],
            ['Inside length × width × height', SIZES['10'].intDimensions, SIZES['20'].intDimensions, SIZES['40'].intDimensions],
            ['Door opening (width × height)', SIZES['10'].doorOpening, SIZES['20'].doorOpening, SIZES['40'].doorOpening],
            ['Inside volume', SIZES['10'].cubicVolume, SIZES['20'].cubicVolume, SIZES['40'].cubicVolume],
          ],
        },
      },
      {
        heading: `Metal storage containers: current starting prices`,
        paragraphs: [
          `These are the current starting prices for the storage containers we sell. They are the price of the container itself, before delivery and sales tax. For how a full price is built, see the [shipping container cost guide](/guides/shipping-container-cost/).`,
        ],
        table: {
          caption: `Storage container starting prices`,
          headers: ['Model', 'Type', 'Starting price'],
          rows: [
            ['[10ft storage container](/products/10ft-storage-container/)', 'Storage ready', price('10ft-storage-container')],
            ['[20ft storage container](/products/20ft-storage-container/)', 'Storage ready', price('20ft-storage-container')],
            ['[40ft storage container](/products/40ft-storage-container/)', 'Storage ready', price('40ft-storage-container')],
            ['[20ft used container](/products/20ft-used-shipping-container/)', 'Wind and watertight', price('20ft-used-shipping-container')],
            ['[10ft container shed](/products/10ft-container-shed/)', 'Shed style', price('10ft-container-shed')],
          ],
        },
        quoteAfter: true,
      },
      {
        heading: `Why choose a metal storage container?`,
        paragraphs: [`Steel storage solves the problems that wear out other sheds:`],
        bulletPoints: [
          `**Security.** Welded steel walls and heavy locking bars are far harder to break into than timber or plastic.`,
          `**Weather.** A sealed steel box keeps out rain, wind and snow, and does not rot.`,
          `**Pests.** There are no gaps for rodents or insects once the doors are shut.`,
          `**Flexibility.** You can move it later, add shelving, or keep it as a long-term outbuilding.`,
        ],
        image: img(METAL, '1', `Row of closed steel container doors in red and grey against a brick wall`, `Locking bars and steel doors are what make a metal storage container a secure store.`),
      },
      {
        heading: `Which size of storage container do you need?`,
        paragraphs: [`Pick the size by what you store and how much room your site has:`],
        bulletPoints: [
          `**10ft:** tools, garden equipment, seasonal items and small stock. Fits tight yards. See the [10 foot container guide](/guides/10-foot-shipping-container-for-sale/).`,
          `**20ft:** the most popular size for homes, farms and small businesses. Holds furniture, equipment or a workshop. See the [20 foot container guide](/guides/20-foot-shipping-container-for-sale/).`,
          `**40ft:** large stock, vehicles and bulk storage on bigger sites. See the [40 foot container guide](/guides/40-foot-shipping-container-for-sale/).`,
        ],
      },
      {
        heading: `How much does delivery add to a storage container?`,
        paragraphs: [
          `A storage container is delivered by truck from our Houston, TX yard, and the delivery price depends on your state. Delivery is free to Texas addresses. These are examples of the delivery price per container:`,
        ],
        table: {
          caption: `Example delivery prices per container`,
          headers: ['Delivery state', 'Delivery price'],
          rows: ['TX', 'OK', 'GA', 'IL', 'NY', 'CA'].map((c) => [US_STATES[c], delivery(c)]),
        },
      },
      {
        heading: `Is your site ready for a storage container?`,
        paragraphs: [
          `The truck needs a clear route and the container needs firm, level, well-drained ground. Before delivery day, check the access width, overhead branches and wires, and the space to tilt and slide the box off. A simple gravel pad or concrete blocks keep the floor dry and the doors working. The [delivery and site prep guide](/guides/shipping-container-delivery-and-site-prep/) has the full checklist.`,
        ],
        image: img(METAL, '2', `Bright red steel container wall on wet paving between stacked containers`, `Storage containers sit on a level pad, so the doors stay square and the floor stays dry.`),
      },
      {
        heading: `How to buy a metal storage container with a free quote`,
        paragraphs: [`You can buy a storage container from our site without a phone call. The steps are short:`],
        bulletPoints: [
          `**Pick your container** from the table above or from our [storage containers for sale](/storage-containers-for-sale/) page.`,
          `**Request your free quote** with the button on this page or on the product page. Tell us your delivery ZIP code and how many you need.`,
          `**We reply with your delivered total,** usually within one business day: the container price, the delivery cost for your ZIP code and sales tax.`,
          `**Approve the quote and pay** by bank wire / ACH, Zelle or cryptocurrency. We schedule delivery as soon as payment is received.`,
        ],
        quoteAfter: true,
      },
      {
        heading: `What to check before you pay`,
        paragraphs: [
          `Confirm the size, the grade and the condition in writing, and ask for photos of the exact unit. Check the floor, the roof and the door seals. The [used container checklist](/guides/buying-a-used-shipping-container-checklist/) walks through every check, and the [grades guide](/guides/shipping-container-grades-explained/) explains each label. If you are weighing a used box against a new one, see the [one-trip vs used comparison](/guides/one-trip-vs-used-shipping-containers/). Our containers include a delivery inspection right and a structural weather-tightness warranty, set out on the [shipping and returns page](/shipping-returns/).`,
        ],
      },
      {
        heading: `What do buyers store in metal containers?`,
        paragraphs: [`The most common uses are:`],
        bulletPoints: [
          `**Tools and equipment** for contractors, farms and landscapers.`,
          `**Business stock and inventory** that needs a secure place on site.`,
          `**Household and seasonal goods** such as furniture, vehicles, boats and decorations.`,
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
    featuredProducts: ['20ft-storage-container', '40ft-storage-container', '10ft-storage-container', '20ft-used-shipping-container'],
    leadModel: 'storage container',
    faqs: [
      {
        question: `How much do metal storage containers cost?`,
        answer: `Ready-made storage containers start at ${price('10ft-storage-container')} for a 10ft, ${price('20ft-storage-container')} for a 20ft and ${price('40ft-storage-container')} for a 40ft. A used 20ft starts at ${price('20ft-used-shipping-container')}. Delivery is extra and priced by state.`,
      },
      {
        question: `What size metal storage container do I need?`,
        answer: `A 10ft suits tools and small stock, a 20ft suits most homes and small businesses, and a 40ft suits large stock or vehicles. Choose the size that fits your site as well as your goods.`,
      },
      {
        question: `Is a metal storage container secure?`,
        answer: `Yes. Welded steel walls and heavy locking bars make a container much harder to break into than a timber or plastic shed. Fit a good lock and place the doors where they are visible.`,
      },
      {
        question: `How much does it cost to deliver a storage container?`,
        answer: `Delivery is priced by state from our Houston, TX yard. It is free to Texas, ${delivery('OK')} to Oklahoma, ${delivery('GA')} to Georgia and ${delivery('CA')} to California.`,
      },
      {
        question: `Can I buy a storage container online?`,
        answer: `Yes. Request a free quote on the product page or with the quote form on this page. We reply with your delivered total, usually within one business day, and schedule delivery once you approve it and payment is received.`,
      },
    ],
    relatedCategories: ['/storage-containers-for-sale/', '/20ft-shipping-containers-for-sale/', '/10ft-shipping-containers-for-sale/', '/shipping-containers-for-sale/'],
    relatedGuides: ['/guides/20-foot-shipping-container-for-sale/', '/guides/shipping-container-sizes/', '/guides/reefer-containers-for-sale/'],
  },

  // ------------------------------------------------------------------ 23. PREFABRICATED HOMES (commercial)
  {
    slug: PREFAB,
    path: `/guides/${PREFAB}/`,
    category: 'buying-delivery',
    navLabel: 'Prefabricated Container Homes',
    h1: 'Prefabricated Shipping Container Homes: Prices, Options and How to Buy',
    title: 'Prefabricated Shipping Container Homes: Prices & Options',
    metaDescription:
      'Compare prefabricated shipping container homes: starting prices by size, what is included, what is not, build time and how to buy. Get a free delivered quote.',
    primaryKeyword: 'prefabricated shipping container homes',
    keywordMetrics: '1,600 / KD 19',
    supportingKeywords: ['pre made shipping container homes', 'pre built shipping container homes'],
    publishedDate: '2026-12-17',
    updatedDate: '2026-12-17',
    summary: `Prefabricated shipping container homes are built in a factory and delivered ready to place, which saves months on site. This guide compares real starting prices from a 20ft home to a luxury villa, explains what is included and what is not, covers build time and delivery, and shows how to buy with a free quote.`,
    heroImage: img(PREFAB, 'hero', 'Modern two-storey house clad in dark metal panels with large windows and a balcony'),
    keyTakeaways: [
      `Prefabricated container homes are built to order and delivered ready to place. Starting prices run from ${price('custom-20ft-shipping-container-house')} for a custom 20ft house to ${price('luxury-3-bedroom-prefabricated-modular-container-home-villa')} for a luxury 3 bedroom villa.`,
      `Each home is built to order and ready to ship ${BUILD_DAYS.min} to ${BUILD_DAYS.max} days after payment, plus delivery time.`,
      `The home price is not the full cost. Budget for delivery, a foundation, utility hookups and permits.`,
      `Request a free delivered quote with your ZIP code and we will confirm the price, inclusions and timing.`,
    ],
    sections: [
      {
        heading: `What are prefabricated shipping container homes?`,
        paragraphs: [
          `Prefabricated shipping container homes are made from steel containers that are cut, insulated and fitted out in a factory, then delivered to your land as a finished or near-finished unit. Buyers also call them pre made shipping container homes or pre built shipping container homes. The attraction is speed and certainty: most of the work happens indoors, off site, to a fixed price, instead of over months on your land.`,
          `They range from a compact 20ft home to multi-container villas. The sections below show real starting prices, what to expect and what to budget on top. For the build-it-yourself route, compare the [cost of container homes](/guides/how-much-do-shipping-container-homes-cost/) and the [step by step build guide](/guides/how-to-build-a-shipping-container-home/). To see finished models, browse our [prefab shipping container homes for sale](/prefab-shipping-container-homes/).`,
        ],
      },
      {
        heading: `Prefabricated container home prices by size`,
        paragraphs: [
          `These are the current starting prices for the prefabricated homes we sell. They are the depot price of the home itself. Delivery is quoted for your ZIP code, and the exact specification is confirmed with you before you order.`,
        ],
        table: {
          caption: `Prefabricated container home starting prices`,
          headers: ['Home', 'Size', 'Starting price'],
          rows: [
            ['[Custom 20ft container house](/products/custom-20ft-shipping-container-house/)', '20ft', price('custom-20ft-shipping-container-house')],
            ['[High quality 20ft prefab house](/products/high-quality-20ft-prefab-shipping-container-house/)', '20ft', price('high-quality-20ft-prefab-shipping-container-house')],
            ['[20ft pre-assembled container home](/products/20ft-pre-assembled-container-home/)', '20ft', price('20ft-pre-assembled-container-home')],
            ['[40ft luxury prefab modern home](/products/40ft-luxury-good-quality-prefab-modern-container-home/)', '40ft', price('40ft-luxury-good-quality-prefab-modern-container-home')],
            ['[Luxury 40ft prefab house, folding panels](/products/luxury-40ft-prefab-container-house-with-easy-folding-sandwich-panels/)', '40ft', price('luxury-40ft-prefab-container-house-with-easy-folding-sandwich-panels')],
            ['[Luxury 3 bedroom modular villa](/products/luxury-3-bedroom-prefabricated-modular-container-home-villa/)', 'Multi-container', price('luxury-3-bedroom-prefabricated-modular-container-home-villa')],
          ],
        },
        quoteAfter: true,
      },
      {
        heading: `Which size of prefab container home should you choose?`,
        paragraphs: [
          `The size decides both the price and how you will live in the home. A 20ft container gives about 160 square feet of floor, which suits a guest house, a studio, a home office or a compact tiny home. A 40ft container gives about 320 square feet, enough for a one-bedroom home with a kitchen and bathroom. Multi-container villas combine several modules for families.`,
          `Think about how the space will be used every day, not only the floor area. A long, narrow plan works best when rooms run end to end, and the [home plans guide](/guides/shipping-container-home-plans/) shows layouts that work. If you are unsure, start with a 20ft or a 40ft and plan to add a module later, because container homes expand easily.`,
        ],
      },
      {
        heading: `How to compare prefab container home quotes`,
        paragraphs: [
          `When you compare pre built shipping container homes from different sellers, compare like with like. Ask each seller for the same list: the size and layout, what is included inside, the build time, the delivery cost to your ZIP code, and what warranty applies. A low headline price often leaves out delivery or finishes, so a quote that lists everything in writing is worth more than a lower number with gaps.`,
        ],
      },
      {
        heading: `What is included in a prefab container home?`,
        paragraphs: [
          `Inclusions vary from one unit to another, so always read the product page and confirm in writing. In general, a prefabricated home is delivered with the steel shell, insulated walls, windows and doors, and the interior layout built in. Many also list kitchens, bathrooms and finishes. A home built to a higher specification will list more.`,
          `Pre made homes are a good fit when you want a predictable price and timeline. If you want to change the layout, ask us before you order, because changes after the build starts are harder.`,
        ],
        image: img(PREFAB, '1', `Covered veranda with a timber floor, red cladding and a dining area overlooking green fields`, `Verandas, finishes and fittings differ by model, so confirm what your home includes before you order.`),
      },
      {
        heading: `What the home price does not include`,
        paragraphs: [`The price of a prefabricated home is not the whole project. Budget for these on top:`],
        bulletPoints: [
          `**Delivery.** Homes are quoted for your ZIP code.`,
          `**A foundation.** The home needs a level, engineered base. See the [foundation guide](/guides/shipping-container-home-foundations/).`,
          `**Utilities.** Water, power and sewer or septic connections.`,
          `**Permits and approvals.** Rules vary by state and county. See [permits by state](/guides/shipping-container-permits-by-state/).`,
          `**Sales tax.** Calculated from your delivery ZIP code.`,
        ],
      },
      {
        heading: `How long does a prefab container home take?`,
        paragraphs: [
          `Each of our homes is built to order. It is ready to ship ${BUILD_DAYS.min} to ${BUILD_DAYS.max} days after payment, plus delivery time to your site. That is far shorter than a site-built house. You can use the time to prepare the foundation and utilities so the home can be set in place as soon as it arrives.`,
        ],
        image: img(PREFAB, '2', `Two small container-style houses with balconies standing in a field of yellow flowers`, `Prepare the base and utilities while your home is built so it can be placed as soon as it arrives.`),
      },
      {
        heading: `Prefab or build it yourself?`,
        paragraphs: [`Weigh the two routes honestly:`],
        bulletPoints: [
          `**Prefab:** fixed price, shorter timeline and less site work. Less freedom to change the layout once it is built.`,
          `**DIY or custom build:** more design freedom, but you manage trades, schedule and risk. See the [home plans guide](/guides/shipping-container-home-plans/) and the [pros and cons guide](/guides/pros-and-cons-of-shipping-container-homes/).`,
        ],
      },
      {
        heading: `How to buy a prefabricated container home`,
        paragraphs: [`Buying is simple, and we confirm the details with you first:`],
        bulletPoints: [
          `**Pick your home** from the table above or browse [container homes for sale](/shipping-container-homes-for-sale/) and [prefab shipping container homes](/prefab-shipping-container-homes/).`,
          `**Request a free delivered quote** with your ZIP code. We confirm the price, inclusions, build time and delivery in writing.`,
          `**Approve the quote and pay** by bank wire / ACH, Zelle or cryptocurrency. We email the payment details.`,
          `**We build and deliver** your home, then you set it on your prepared base.`,
        ],
        quoteAfter: true,
      },
      {
        heading: `Sales tax, payment and what happens next`,
        paragraphs: [
          `Prices on the site do not include sales tax. Tax is calculated from your delivery ZIP code and added to the payment details we email you. The full policy is on the [shipping and returns page](/shipping-returns/). A member of our sales team will reply from our sales address, usually within one business day.`,
          `Looking for something smaller or simpler? See our [tiny house container homes](/tiny-house-container-homes/) or browse all [shipping containers for sale](/shipping-containers-for-sale/).`,
        ],
      },
    ],
    featuredProducts: ['20ft-pre-assembled-container-home', '40ft-luxury-good-quality-prefab-modern-container-home', 'luxury-3-bedroom-prefabricated-modular-container-home-villa', 'high-quality-20ft-prefab-shipping-container-house'],
    leadModel: 'prefab container home',
    faqs: [
      {
        question: `How much do prefabricated shipping container homes cost?`,
        answer: `Starting prices run from ${price('custom-20ft-shipping-container-house')} for a custom 20ft house to ${price('luxury-3-bedroom-prefabricated-modular-container-home-villa')} for a luxury 3 bedroom villa. Delivery, a foundation, utilities and permits are extra.`,
      },
      {
        question: `What does pre made or pre built mean?`,
        answer: `It means the home is built in a factory and delivered ready to place, instead of being built on your land. Most of the work is done off site to a fixed price.`,
      },
      {
        question: `How long does a prefab container home take to build?`,
        answer: `Each home is built to order and ready to ship ${BUILD_DAYS.min} to ${BUILD_DAYS.max} days after payment, plus delivery time to your site.`,
      },
      {
        question: `Do I need a foundation for a prefab container home?`,
        answer: `Yes. The home needs a level, stable base and utility connections. Prepare them while the home is being built so it can be placed on arrival.`,
      },
      {
        question: `How do I get an exact price for my address?`,
        answer: `Request a free quote with your ZIP code and the home you want. We reply with the price, inclusions, build time and delivery, usually within one business day.`,
      },
    ],
    relatedCategories: ['/prefab-shipping-container-homes/', '/shipping-container-homes-for-sale/', '/tiny-house-container-homes/', '/shipping-containers-for-sale/'],
    relatedGuides: ['/guides/container-home-manufacturers/', '/guides/how-much-do-shipping-container-homes-cost/', '/guides/shipping-container-home-plans/', '/guides/shipping-container-permits-by-state/', '/guides/luxury-container-homes/', '/guides/container-home-kits-for-sale/'],
  },
];
