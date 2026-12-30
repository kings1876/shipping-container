import { GuidePageData } from '../../types/seo';
import { DELIVERY_RATES, US_STATES, deliveryStates } from '../deliveryRates';
import { BUILD_DAYS } from '../../lib/leadTime';
import { SIZES } from '../sizes';
import { img, price } from './helpers';

const SEA = 'sea-containers-for-sale';
const STORAGE_HOMES = 'storage-container-homes';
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

export const GUIDES_GROUP_17: GuidePageData[] = [
  // ------------------------------------------------------------------ 36. SEA CONTAINERS FOR SALE (transactional)
  {
    slug: SEA,
    path: `/guides/${SEA}/`,
    category: 'buying-delivery',
    navLabel: 'Sea Containers for Sale',
    h1: 'Sea Containers for Sale: Grades, Prices and Delivery to Your Door',
    title: 'Sea Containers for Sale: Grades, Prices & Delivery',
    metaDescription:
      'Sea containers for sale in 10ft, 20ft and 40ft. Compare used, cargo-worthy and one-trip grades, see real starting prices and delivery by state, then get a free quote.',
    primaryKeyword: 'sea containers for sale',
    keywordMetrics: '2,900 / KD 14',
    supportingKeywords: ['used sea containers for sale', 'sea cans for sale'],
    publishedDate: '2026-12-30',
    updatedDate: '2026-12-30',
    summary: `A sea container is simply a shipping container: the same steel ISO box that crosses the ocean on a cargo ship. Buyers also call it a sea can or a sea box. This guide explains the grades of sea containers for sale, gives the current starting prices for 10ft, 20ft and 40ft units, shows the delivery price to every state we serve from our Houston, TX yard and tells you how to get a free delivered quote.`,
    heroImage: img(SEA, 'hero', 'Tall stacks of red, blue and yellow steel shipping containers against a blue sky'),
    keyTakeaways: [
      `Sea container, sea can, shipping container and ISO container all describe the same steel box. The grade and the delivered price are what differ.`,
      `Starting prices: ${price('10ft-used-shipping-container')} for a used 10ft, ${price('20ft-used-shipping-container')} for a used 20ft and ${price('40ft-used-shipping-container')} for a used 40ft.`,
      `Choose the grade for your use. Used containers suit storage, cargo-worthy ones have passed a structural survey for transport, and one-trip containers are close to new.`,
      `Delivery is free to Texas and priced by state elsewhere. Request a free quote with your ZIP code for your exact total.`,
    ],
    sections: [
      {
        heading: `What is a sea container?`,
        paragraphs: [
          `A sea container is a standard steel intermodal container, built to be stacked on a ship, lifted by crane and carried by truck or rail. The same box is called a shipping container, a cargo container, an ISO container or, in some regions, a sea can. When buyers look for sea containers for sale, they usually want one of two things: a tough, weatherproof box for storage on their own land, or a base for a workshop, office or home.`,
          `Most sea containers come in three lengths: 10ft, 20ft and 40ft. A 40ft container is also sold in a high cube version that is one foot taller. If you are still choosing a size, our [shipping container sizes guide](/guides/shipping-container-sizes/) lists the full dimensions.`,
        ],
      },
      {
        heading: `Sea container grades: used, cargo-worthy and one-trip`,
        paragraphs: [
          `The grade tells you how much life a sea container has already had, and it is the biggest driver of price. Ask every seller which grade you are getting and ask to see photos of the exact unit. Our [grades guide](/guides/shipping-container-grades-explained/) goes into more detail.`,
        ],
        table: {
          caption: `Sea container grades compared`,
          headers: ['Grade', 'What it means', 'Best for'],
          rows: [
            ['Used (wind and watertight)', 'Has worked at sea, can show dents and surface rust, but keeps wind and rain out', 'Storage, sheds, workshops'],
            ['Cargo-worthy', 'Has passed a structural survey, so it is suitable for shipping goods by sea or rail', 'Shipping and storage'],
            ['One-trip', 'Used for one voyage only, so it is close to new with clean paint and door seals', 'Conversions, homes and offices'],
          ],
        },
        image: img(SEA, '1', `Truck and trailer carrying a steel container along a container yard lane between stacked boxes`, `Sea containers are moved by truck from the yard to your site. Check the grade and photos before they are loaded.`),
      },
      {
        heading: `Sea container prices: current starting prices`,
        paragraphs: [
          `These are the starting prices of the sea containers we sell. They are the price of the container itself, before delivery and sales tax. For how a full price is built, see the [shipping container cost guide](/guides/shipping-container-cost/).`,
        ],
        table: {
          caption: `Sea container starting prices`,
          headers: ['Model', 'Grade', 'Starting price'],
          rows: [
            ['[10ft used container](/products/10ft-used-shipping-container/)', 'Used', price('10ft-used-shipping-container')],
            ['[20ft used container](/products/20ft-used-shipping-container/)', 'Used', price('20ft-used-shipping-container')],
            ['[20ft cargo-worthy container](/products/20ft-cargo-worthy-shipping-container/)', 'Cargo-worthy', price('20ft-cargo-worthy-shipping-container')],
            ['[20ft one-trip container](/products/20ft-one-trip-shipping-container/)', 'One-trip', price('20ft-one-trip-shipping-container')],
            ['[40ft used container](/products/40ft-used-shipping-container/)', 'Used', price('40ft-used-shipping-container')],
            ['[40ft one-trip container](/products/40ft-one-trip-shipping-container/)', 'One-trip', price('40ft-one-trip-shipping-container')],
          ],
        },
        quoteAfter: true,
      },
      {
        heading: `Sizes of sea containers`,
        paragraphs: [
          `A 10ft sea container is ${SIZES['10'].extDimensions} outside and holds about ${SIZES['10'].cubicVolume}. A 20ft is ${SIZES['20'].extDimensions} outside with about ${SIZES['20'].cubicVolume} inside, and it is the most popular size for storage. A 40ft doubles the length for large loads and bigger projects. See the dedicated guides for the [20 foot](/guides/20-foot-shipping-container-for-sale/) and [40ft](/guides/40-foot-shipping-container-for-sale/) containers.`,
        ],
      },
      {
        heading: `Delivery price to your state`,
        paragraphs: [
          `This is the delivery price per container to every state we serve, from our Houston, TX yard. Find your state, add the delivery price to the container price above and you have your total before sales tax. Your quote confirms the exact cost for your ZIP code. The [delivery page](/delivery/) explains how truck delivery works.`,
        ],
        table: {
          caption: `Delivery price per container by state, cheapest first`,
          headers: ['State', 'Delivery', 'State', 'Delivery', 'State', 'Delivery'],
          rows: stateRows,
        },
        image: img(SEA, '2', `Large stacks of yellow, red and blue steel containers in a yard under a bright sky`, `A yard holds many grades side by side, so ask which grade and which exact container is being quoted.`),
      },
      {
        heading: `What to check before you buy a sea container`,
        paragraphs: [`Whether you buy from us or someone else, ask for these in writing:`],
        bulletPoints: [
          `**Photos of the exact container,** inside and out, not a stock picture.`,
          `**The grade:** used, cargo-worthy or one-trip.`,
          `**The delivered total,** including delivery, fees and sales tax.`,
          `**The door seals and floor condition,** which decide whether it stays dry.`,
          `**An inspection right and a warranty.** Ours are set out on the [shipping and returns page](/shipping-returns/).`,
        ],
      },
      {
        heading: `Prepare your site for delivery`,
        paragraphs: [
          `The truck needs a clear route, and the container needs firm, level, well-drained ground. Check the access width and overhead wires before delivery day. The [delivery and site prep guide](/guides/shipping-container-delivery-and-site-prep/) has the full checklist, and our [used container guide](/guides/buying-a-used-shipping-container-checklist/) shows what to inspect when it arrives.`,
        ],
      },
      {
        heading: `How to buy a sea container with a free quote`,
        paragraphs: [`You can start without a phone call. The steps are short:`],
        bulletPoints: [
          `**Pick your container** from the table above or browse [shipping containers for sale](/shipping-containers-for-sale/) and [used shipping containers for sale](/used-shipping-containers-for-sale/).`,
          `**Request your free quote** with the button on this page. Tell us your delivery ZIP code and the size you need.`,
          `**We reply with your delivered total,** usually within one business day: the price, delivery for your ZIP code and sales tax.`,
          `**Approve the quote and pay** by bank wire / ACH, Zelle or cryptocurrency. We schedule delivery once payment is received.`,
        ],
        quoteAfter: true,
      },
      {
        heading: `Sales tax, payment and what happens next`,
        paragraphs: [
          `Prices on the site do not include sales tax. Tax is calculated from your delivery ZIP code and added to the quote and payment details we email you. A member of our sales team will reply from our sales address, usually within one business day.`,
        ],
      },
    ],
    featuredProducts: ['20ft-used-shipping-container', '40ft-used-shipping-container', '20ft-cargo-worthy-shipping-container', '20ft-one-trip-shipping-container'],
    leadModel: 'sea container',
    faqs: [
      {
        question: `What is a sea container?`,
        answer: `A sea container is a standard steel shipping container, the same box used on cargo ships. It is also called a sea can, cargo container or ISO container. It comes in 10ft, 20ft and 40ft lengths.`,
      },
      {
        question: `How much do sea containers cost?`,
        answer: `A used 10ft starts at ${price('10ft-used-shipping-container')}, a used 20ft at ${price('20ft-used-shipping-container')} and a used 40ft at ${price('40ft-used-shipping-container')}. One-trip containers cost more. Delivery and sales tax are added in your quote.`,
      },
      {
        question: `Are used sea containers good for storage?`,
        answer: `Yes. A wind and watertight used sea container is a common, durable choice for storage. Ask for photos of the exact unit and check the door seals and floor.`,
      },
      {
        question: `How much is delivery to my state?`,
        answer: `Delivery is priced by state from our Houston yard. It is free to Texas, ${delivery('OK')} to Oklahoma, ${delivery('GA')} to Georgia, ${delivery('IL')} to Illinois and ${delivery('CA')} to California. The table above lists every state.`,
      },
      {
        question: `How do I get an exact price for my address?`,
        answer: `Request a free quote with your ZIP code and the container you want. We reply with the price, delivery and total, usually within one business day.`,
      },
    ],
    relatedCategories: ['/shipping-containers-for-sale/', '/used-shipping-containers-for-sale/', '/20ft-shipping-containers-for-sale/', '/40ft-shipping-containers-for-sale/'],
    relatedGuides: ['/guides/shipping-container-grades-explained/', '/guides/second-hand-shipping-containers-for-sale/', '/guides/shipping-container-delivery-and-site-prep/'],
  },

  // ------------------------------------------------------------------ 37. STORAGE CONTAINER HOMES (commercial)
  {
    slug: STORAGE_HOMES,
    path: `/guides/${STORAGE_HOMES}/`,
    category: 'container-homes',
    navLabel: 'Storage Container Homes',
    h1: 'Storage Container Homes: Costs, Options and How to Buy',
    title: 'Storage Container Homes: Costs, Options & Free Quote',
    metaDescription:
      'Thinking about storage container homes? Compare real starting prices for ready-built homes and cabins, what the price leaves out, and get a free delivered quote.',
    primaryKeyword: 'storage container homes',
    keywordMetrics: '8,100 / KD 14',
    supportingKeywords: ['storage container house', 'storage container cabin'],
    publishedDate: '2026-12-30',
    updatedDate: '2026-12-30',
    summary: `Storage container homes are houses, cabins and tiny homes made from the same steel containers used for storage and shipping. They appeal to buyers who want a durable shell, a lower starting price and a quicker build. This guide compares the real starting prices of the ready-built homes we sell, explains what a storage container house price leaves out and shows how to get a free delivered quote.`,
    heroImage: img(STORAGE_HOMES, 'hero', 'Two dark container-style cabins with large windows standing in a field of yellow flowers'),
    keyTakeaways: [
      `A storage container home is built from a steel storage or shipping container. The finished home, not the bare box, is what you live in.`,
      `Our ready-built container homes start at ${price('fully-equipped-20ft-shipping-container-home')} for a fully equipped 20ft home and ${price('custom-40ft-shipping-container-house')} for a custom 40ft house.`,
      `The price rarely includes delivery, a foundation, utilities, permits or sales tax. Budget for each.`,
      `Each home is built to order and is ready to ship ${BUILD_DAYS.min} to ${BUILD_DAYS.max} days after payment, plus delivery time. Request a free quote with your ZIP code.`,
    ],
    sections: [
      {
        heading: `What are storage container homes?`,
        paragraphs: [
          `Storage container homes use heavy-duty steel containers, the kind sold for storage and shipping, as the structure of a house. The steel shell is strong, stackable and weatherproof, so a builder only has to cut the openings, insulate, wire, plumb and finish it. Many buyers use the words storage container house and shipping container home to mean the same thing, and for practical purposes they are.`,
          `People choose them for a few reasons: a modest starting price compared with traditional building, a shorter build time, and a style that suits guest houses, cabins, studios and tiny homes. They are not right for everyone, and the finished cost depends heavily on how much work is done to the box. Our [pros and cons guide](/guides/pros-and-cons-of-shipping-container-homes/) gives a balanced view.`,
        ],
      },
      {
        heading: `Storage container home prices: ready-built options`,
        paragraphs: [
          `These are the current starting prices of the homes and cabins we sell. They are the depot price of the home itself. Delivery is quoted for your ZIP code, and we confirm the exact specification with you in writing before you pay. For a full budget, see the [container home cost guide](/guides/how-much-do-shipping-container-homes-cost/).`,
        ],
        table: {
          caption: `Container home starting prices`,
          headers: ['Home', 'Type', 'Starting price'],
          rows: [
            ['[Fully equipped 20ft home](/products/fully-equipped-20ft-shipping-container-home/)', '20ft, ready to live in', price('fully-equipped-20ft-shipping-container-home')],
            ['[Custom 40ft container house](/products/custom-40ft-shipping-container-house/)', '40ft, off-grid options', price('custom-40ft-shipping-container-house')],
            ['[20ft pre-assembled home](/products/20ft-pre-assembled-container-home/)', '20ft, off-grid options', price('20ft-pre-assembled-container-home')],
            ['[20ft container cabin](/products/20ft-container-cabin/)', '20ft, cabin', price('20ft-container-cabin')],
            ['[20ft tiny container home](/products/20ft-tiny-container-home/)', '20ft, tiny home', price('20ft-tiny-container-home')],
          ],
        },
        quoteAfter: true,
      },
      {
        heading: `What a storage container house price leaves out`,
        paragraphs: [
          `The sticker price of a home is not the whole project. Before you compare a storage container house with a traditional build, add up the extras:`,
        ],
        bulletPoints: [
          `**Delivery.** A home is heavy and needs a truck, quoted for your ZIP code.`,
          `**A foundation.** The home needs a level, stable base. See the [foundation guide](/guides/shipping-container-home-foundations/).`,
          `**Utilities.** Water, power and sewer or septic, or an off-grid system.`,
          `**Permits and approvals.** Your area decides what you need.`,
          `**Sales tax,** calculated from your delivery ZIP code.`,
        ],
        image: img(STORAGE_HOMES, '1', `Low house with a corrugated metal roof and wooden base surrounded by aloe plants and rocks`, `Site work, planting and utilities are separate from the price of the home, so budget for them.`),
      },
      {
        heading: `Storage container cabins and tiny homes`,
        paragraphs: [
          `If you do not need a full house, a storage container cabin is the simplest place to start. A 20ft cabin or [tiny container home](/products/20ft-tiny-container-home/) suits a guest room, a studio, a hunting lodge or a rental spot. Browse our [container cabins](/shipping-container-cabins/) and [tiny house container homes](/tiny-house-container-homes/), or see [container homes for sale](/shipping-container-homes-for-sale/) for larger layouts.`,
        ],
      },
      {
        heading: `Is a storage container home allowed where you live?`,
        paragraphs: [
          `Local zoning and building codes decide whether you can place a container home, and the rules differ from one county to the next. Call your planning office before you pay for anything, and read our [permits by state guide](/guides/shipping-container-permits-by-state/) for the questions to ask. This is general information, not legal advice.`,
        ],
        image: img(STORAGE_HOMES, '2', `Bright open living and dining area with a timber table, grey chairs and large glass doors to a deck`, `A finished interior is what you are really buying, so ask for the specification in writing.`),
      },
      {
        heading: `Storage container home or traditional build?`,
        paragraphs: [
          `A traditional house is built on site over many months, in all weather, and its price depends on labour and material costs that can move during the job. A storage container home is made in a workshop, so the build time is short and fixed, and you know the price of the home before work starts. The trade-offs are real, though. Steel needs good insulation to stay comfortable, openings must be framed properly, and some lenders and local offices treat container homes differently from conventional houses. Talk to your lender, insurer and planning office early, and compare the full installed cost of both routes, not only the price of the home.`,
        ],
      },
      {
        heading: `Buying a shell and finishing it yourself`,
        paragraphs: [
          `Some buyers prefer to start with the container and finish it themselves. A [used 20ft container](/products/20ft-used-shipping-container/) starts at ${price('20ft-used-shipping-container')}. Be realistic about the skill and time involved, because cutting steel weakens the box unless it is framed properly. Read our [how to build a shipping container home guide](/guides/how-to-build-a-shipping-container-home/) and the [building plans guide](/guides/shipping-container-home-plans/) before you start.`,
        ],
      },
      {
        heading: `More guides before you decide`,
        paragraphs: [
          `Compare styles in the [container home ideas guide](/guides/shipping-container-home-ideas/), see ready-made options in our [prefabricated container homes guide](/guides/prefabricated-shipping-container-homes/), and read about choosing a fabricator in our [container home builders guide](/guides/container-home-builders/).`,
        ],
      },
      {
        heading: `How to buy a storage container home with a free quote`,
        paragraphs: [`Buying is simple, and we confirm the details with you first:`],
        bulletPoints: [
          `**Pick your home** from the table above, or tell us what you need.`,
          `**Request a free delivered quote** with your ZIP code. We confirm the price, inclusions, build time and delivery in writing.`,
          `**Approve the quote and pay** by bank wire / ACH, Zelle or cryptocurrency. We email the payment details.`,
          `**We build and deliver** your home, then you set it on your prepared base.`,
        ],
        quoteAfter: true,
      },
      {
        heading: `Sales tax, payment and what happens next`,
        paragraphs: [
          `Prices on the site do not include sales tax. Tax is calculated from your delivery ZIP code and added to the quote and payment details we email you. The full policy is on the [shipping and returns page](/shipping-returns/). A member of our sales team will reply from our sales address, usually within one business day.`,
        ],
      },
    ],
    featuredProducts: ['fully-equipped-20ft-shipping-container-home', 'custom-40ft-shipping-container-house', '20ft-pre-assembled-container-home', '20ft-container-cabin'],
    leadModel: 'container home',
    faqs: [
      {
        question: `How much do storage container homes cost?`,
        answer: `Our ready-built homes start at ${price('fully-equipped-20ft-shipping-container-home')} for a fully equipped 20ft home and ${price('custom-40ft-shipping-container-house')} for a custom 40ft house. Delivery, a foundation, utilities, permits and sales tax are extra.`,
      },
      {
        question: `Is a storage container house the same as a shipping container home?`,
        answer: `In practice, yes. Both are homes made from steel containers. The difference is mostly the name buyers use. What matters is the grade of the steel, the build quality and what the price includes.`,
      },
      {
        question: `Can I live in a storage container?`,
        answer: `A bare container is not a home. It needs insulation, wiring, plumbing and approvals first. A finished container home can be lived in where local rules allow it, so check with your planning office.`,
      },
      {
        question: `How long does a storage container home take to build?`,
        answer: `Each of our homes is built to order and is ready to ship ${BUILD_DAYS.min} to ${BUILD_DAYS.max} days after payment, plus delivery time.`,
      },
      {
        question: `How do I get an exact price for my address?`,
        answer: `Request a free quote with your ZIP code and the home you want. We reply with the price, inclusions, build time and delivery, usually within one business day.`,
      },
    ],
    relatedCategories: ['/shipping-container-homes-for-sale/', '/shipping-container-cabins/', '/tiny-house-container-homes/', '/storage-containers-for-sale/'],
    relatedGuides: ['/guides/how-much-do-shipping-container-homes-cost/', '/guides/container-home-builders/', '/guides/prefabricated-shipping-container-homes/'],
  },
];
