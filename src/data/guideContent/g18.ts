import { GuidePageData } from '../../types/seo';
import { BUILD_DAYS } from '../../lib/leadTime';
import { img, price } from './helpers';

const BUY_HOME = 'buy-shipping-container-home';
const MAKERS = 'container-home-manufacturers';

export const GUIDES_GROUP_18: GuidePageData[] = [
  // ------------------------------------------------------------------ 38. BUY SHIPPING CONTAINER HOME (transactional)
  {
    slug: BUY_HOME,
    path: `/guides/${BUY_HOME}/`,
    category: 'container-homes',
    navLabel: 'Buy a Shipping Container Home',
    h1: 'Buy a Shipping Container Home: Prices, Options and How It Works',
    title: 'Buy Shipping Container Home: Prices & Free Quote',
    metaDescription:
      'Want to buy a shipping container home? See real starting prices, the three ways to buy, what the price leaves out and how to get a free delivered quote.',
    primaryKeyword: 'buy shipping container home',
    keywordMetrics: '8,100 / KD 14',
    supportingKeywords: ['buy a container home', 'container houses for sale'],
    publishedDate: '2027-01-02',
    updatedDate: '2027-01-02',
    summary: `When you buy a shipping container home you are really choosing between three things: a finished home built for you, a bare container you finish yourself, or a home made by a local builder. This guide compares the three routes, gives the current starting prices of the container houses for sale on our site, lists what every price leaves out and shows how to get a free delivered quote for your ZIP code.`,
    heroImage: img(BUY_HOME, 'hero', 'Bright yellow steel container home with a flat roof and windows standing on a lawn in a park'),
    keyTakeaways: [
      `There are three ways to buy a container home: a ready-built home, a bare container you finish yourself, or a local builder. The route decides your cost, your time and your risk.`,
      `Our ready-built homes start at ${price('fully-equipped-20ft-shipping-container-home')} for a fully equipped 20ft home and ${price('custom-40ft-shipping-container-house')} for a custom 40ft house.`,
      `The price of the home does not include delivery, a foundation, utilities, permits or sales tax. Budget for each before you commit.`,
      `Each home is built to order and is ready to ship ${BUILD_DAYS.min} to ${BUILD_DAYS.max} days after payment, plus delivery time. Request a free quote with your ZIP code for a written price.`,
    ],
    sections: [
      {
        heading: `What it means to buy a shipping container home`,
        paragraphs: [
          `A shipping container home is a house, cabin or tiny home made from a steel shipping container. The container gives you a strong, weatherproof shell. What turns it into a home is the work done to it: openings cut for doors and windows, framing and insulation, wiring, plumbing, a kitchen, a bathroom and finishes.`,
          `That is why the phrase buy a container home covers very different purchases. Some buyers want a finished house delivered to their land. Others want only the steel box and plan to do the rest themselves. Before you compare any prices, decide which of these you mean, because a bare container and a finished home are not the same product and their prices are not comparable.`,
        ],
      },
      {
        heading: `Container houses for sale: current starting prices`,
        paragraphs: [
          `These are the starting prices of the container houses for sale on our site. Each is the price of the home itself. Delivery is quoted for your ZIP code, and we confirm the exact specification with you in writing before you pay. For a complete budget, read the [container home cost guide](/guides/how-much-do-shipping-container-homes-cost/).`,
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
        heading: `Three ways to buy a container home`,
        paragraphs: [
          `Almost every purchase falls into one of three routes. None is right for everybody, so match the route to your budget, your skills and how soon you need to move in.`,
        ],
        table: {
          caption: `Ways to buy a container home compared`,
          headers: ['Route', 'What you get', 'Price certainty', 'Your work'],
          rows: [
            ['Ready-built home', 'A finished home made in a workshop and delivered', 'High: a written price for the home', 'Foundation, utilities and permits'],
            ['Bare container, finished yourself', 'A steel box, often a [used 20ft container](/products/20ft-used-shipping-container/)', 'Low: the conversion cost is yours to control', 'Cutting, framing, insulation, wiring and plumbing'],
            ['Local builder', 'A home built on your site by a contractor', 'Medium: depends on the contract', 'Choosing, briefing and supervising the builder'],
          ],
        },
        image: img(BUY_HOME, '1', `Two workers in high-visibility clothing guiding a dark green steel container as it is lowered from a truck`, `Delivery day: a steel unit is guided into place. Check the access route and ground before the truck arrives.`),
      },
      {
        heading: `What the price of a container home leaves out`,
        paragraphs: [
          `The most common mistake buyers make is to compare the price of a home with the price of a finished house on a lot. They are different things. Before you decide, add up everything the sticker price leaves out:`,
        ],
        bulletPoints: [
          `**Delivery.** A home is heavy and needs a truck, and sometimes a crane. The cost depends on your ZIP code.`,
          `**A foundation.** The home needs a level, stable base. Our [foundation guide](/guides/shipping-container-home-foundations/) explains the common options.`,
          `**Utilities.** Water, power and sewer or septic, or an off-grid system.`,
          `**Permits and approvals.** Your local office decides what you need before the home is placed.`,
          `**Sales tax,** calculated from your delivery ZIP code.`,
          `**Furniture, landscaping and driveway access,** which are easy to forget.`,
        ],
      },
      {
        heading: `What to check before you buy`,
        paragraphs: [
          `Whoever you buy from, ask for these in writing and keep the answers with your records:`,
        ],
        bulletPoints: [
          `**A written specification:** the size, insulation, windows, fittings and finishes that the price covers.`,
          `**Photos of the actual model,** not only a render or a stock picture.`,
          `**The build time and who is responsible for it.** Ours is ${BUILD_DAYS.min} to ${BUILD_DAYS.max} days after payment, plus delivery time.`,
          `**What is not included.** Ask for a list of the extras you must arrange yourself.`,
          `**Delivery terms,** including the access the truck needs and who unloads.`,
          `**Return and shipping terms.** Ours are on the [shipping and returns page](/shipping-returns/).`,
        ],
        image: img(BUY_HOME, '2', `Compact modern kitchen with white upper cabinets, dark lower units, a built-in oven and a small plant on the counter`, `A finished interior is what you are really buying, so ask for the specification and fittings in writing.`),
      },
      {
        heading: `Can you live in a container home where you want to buy?`,
        paragraphs: [
          `Zoning and building rules decide whether a container home can go on a given piece of land, and they differ from one county and city to the next. Some areas treat a finished container home like any other dwelling. Others have extra rules. Call your planning or building office before you pay for a home, and read our [permits by state guide](/guides/shipping-container-permits-by-state/) for the questions to ask. This is general information, not legal advice.`,
        ],
      },
      {
        heading: `Paying for a container home`,
        paragraphs: [
          `Ask your bank or lender early if you plan to borrow. Some lenders treat a container home differently from a conventional house, and the answer can affect which route you choose. We accept bank wire or ACH, Zelle and cryptocurrency, and we email the payment details with your quote once you approve it. We never take card details on this site.`,
        ],
      },
      {
        heading: `Other guides to read before you buy`,
        paragraphs: [
          `If you want to compare homes built from a kit, read our [container home kits guide](/guides/container-home-kits-for-sale/). To weigh a local contractor, see the [container home builders guide](/guides/container-home-builders/). If you like the idea of a modern storage-style house, our [storage container homes guide](/guides/storage-container-homes/) compares the options, and the [pros and cons guide](/guides/pros-and-cons-of-shipping-container-homes/) gives a balanced view.`,
        ],
      },
      {
        heading: `How to buy a container home with a free quote`,
        paragraphs: [`You can start without a phone call. The steps are short:`],
        bulletPoints: [
          `**Pick your home** from the table above, or browse [container homes for sale](/shipping-container-homes-for-sale/) and [tiny house container homes](/tiny-house-container-homes/).`,
          `**Request your free quote** with the button on this page. Give us your delivery ZIP code and the home you like.`,
          `**We reply with your written quote,** usually within one business day: the price, inclusions, build time and delivery for your ZIP code.`,
          `**Approve the quote and pay** by bank wire / ACH, Zelle or cryptocurrency. We start your build once payment is received.`,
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
    featuredProducts: ['fully-equipped-20ft-shipping-container-home', 'custom-40ft-shipping-container-house', '20ft-pre-assembled-container-home', '20ft-container-cabin'],
    leadModel: 'container home',
    faqs: [
      {
        question: `How much does it cost to buy a shipping container home?`,
        answer: `Our ready-built homes start at ${price('fully-equipped-20ft-shipping-container-home')} for a fully equipped 20ft home and ${price('custom-40ft-shipping-container-house')} for a custom 40ft house. Delivery, a foundation, utilities, permits and sales tax are extra.`,
      },
      {
        question: `Where can I buy a container home?`,
        answer: `You can buy one from a fabricator that builds homes in a workshop, from a local builder who builds on your land, or buy a bare container and finish it yourself. We sell ready-built homes and deliver them to your site. Request a free quote to start.`,
      },
      {
        question: `Can I buy a container home online?`,
        answer: `You can start online by choosing a home and requesting a free quote with your ZIP code. We confirm the price, inclusions and delivery in writing, then you approve the quote and pay. We do not take card payments on the site.`,
      },
      {
        question: `How long does it take to get a container home?`,
        answer: `Each of our homes is built to order and is ready to ship ${BUILD_DAYS.min} to ${BUILD_DAYS.max} days after payment, plus delivery time.`,
      },
      {
        question: `Do I need a permit to place a container home?`,
        answer: `Most areas need one before a home is placed. Rules differ by county and city, so call your local planning or building office before you pay. Our [permits guide](/guides/shipping-container-permits-by-state/) lists what to ask.`,
      },
    ],
    relatedCategories: ['/shipping-container-homes-for-sale/', '/tiny-house-container-homes/', '/shipping-container-cabins/', '/modular-homes-for-sale/'],
    relatedGuides: ['/guides/how-much-do-shipping-container-homes-cost/', '/guides/container-home-kits-for-sale/', '/guides/prefabricated-shipping-container-homes/'],
  },

  // ------------------------------------------------------------------ 39. CONTAINER HOME MANUFACTURERS (commercial)
  {
    slug: MAKERS,
    path: `/guides/${MAKERS}/`,
    category: 'container-homes',
    navLabel: 'Container Home Manufacturers',
    h1: 'Container Home Manufacturers: How to Compare Them and What to Ask',
    title: 'Container Home Manufacturers: Compare & Choose',
    metaDescription:
      'Comparing container home manufacturers? Learn how they differ from builders and suppliers, what to ask before you pay, and get a free quote on ready-built homes.',
    primaryKeyword: 'container home manufacturers',
    keywordMetrics: '1,600 / KD 21',
    supportingKeywords: ['container home suppliers', 'container house manufacturers'],
    publishedDate: '2027-01-02',
    updatedDate: '2027-01-02',
    summary: `A container home manufacturer builds the home in a workshop and ships it to you finished. That is different from a builder, who works on your land, and from a supplier, who may only sell the container. This guide explains the differences, gives you a checklist for comparing container house manufacturers, lists the warning signs to watch for and shows the current starting prices of the ready-built homes we sell, with a free quote.`,
    heroImage: img(MAKERS, 'hero', 'Long bright steel fabrication workshop with workbenches, steel profiles and an overhead roof structure'),
    keyTakeaways: [
      `A manufacturer builds the whole home in a workshop and delivers it. A builder works on your site. A supplier may sell only the container or the parts.`,
      `Compare container home manufacturers on the same checklist: a written specification, build time, what the price includes, delivery and payment terms.`,
      `Factory building is usually faster and more controlled than on-site work, and the price is fixed before the work starts.`,
      `Our ready-built homes start at ${price('fully-equipped-20ft-shipping-container-home')} and are ready to ship ${BUILD_DAYS.min} to ${BUILD_DAYS.max} days after payment, plus delivery time.`,
    ],
    sections: [
      {
        heading: `What a container home manufacturer does`,
        paragraphs: [
          `A container home manufacturer takes a steel shipping container, or a set of them, and turns it into a finished home in a workshop. The work usually includes cutting the openings, reinforcing the steel, insulating, installing windows and doors, wiring, plumbing, fitting a kitchen and bathroom and finishing the interior. The home is then loaded on a truck and delivered to your land.`,
          `Doing this in a factory has clear advantages. The work is done under cover, in every season, with tools and a team that repeat the same tasks. You also receive a fixed price for the home before the work starts, instead of a budget that moves during a long build on site.`,
        ],
      },
      {
        heading: `Manufacturer, builder or supplier: what is the difference?`,
        paragraphs: [
          `People use these words loosely, which is why comparing container house manufacturers can be confusing. Ask every company which of these it actually is:`,
        ],
        table: {
          caption: `Manufacturer, builder and supplier compared`,
          headers: ['Type', 'What it does', 'Where the work happens'],
          rows: [
            ['Manufacturer', 'Builds the complete home and ships it finished', 'In a workshop'],
            ['Builder', 'Builds or converts the home for you, often from your design', 'On your site, or in the builder\'s yard'],
            ['Supplier', 'Sells containers, parts or materials; may not build anything', 'Not applicable: you arrange the conversion'],
          ],
        },
        image: img(MAKERS, '1', `Crane lifting a dark green steel container through a blue sky with white clouds`, `A finished unit is lifted by crane at the site. Ask every manufacturer how delivery and placement are handled.`),
      },
      {
        heading: `How to compare container home suppliers and manufacturers`,
        paragraphs: [
          `Use the same checklist for every company on your shortlist, so the quotes can be compared line by line. Ask for each answer in writing.`,
        ],
        table: {
          caption: `Checklist for comparing manufacturers`,
          headers: ['Question', 'Why it matters'],
          rows: [
            ['Where is the home built?', 'A workshop gives you control over quality and build time'],
            ['Is there a written specification?', 'It shows the insulation, windows, fittings and finishes the price covers'],
            ['What is the build time?', 'It lets you plan delivery and your site work'],
            ['What does the price include?', 'Delivery, a foundation, utilities and tax are often extra'],
            ['How is delivery handled?', 'Access, unloading and placement affect your cost'],
            ['What are the payment terms?', 'Know when money is due and how it is paid'],
          ],
        },
      },
      {
        heading: `Questions to ask every container home manufacturer`,
        paragraphs: [`Put these to every company before you pay a deposit:`],
        bulletPoints: [
          `**Can I see photos of a finished home you have built,** not only renders?`,
          `**Who designs and who reinforces the steel** where the openings are cut?`,
          `**How is the home insulated,** and what keeps condensation and heat under control?`,
          `**What is the build time,** and what happens if it runs late?`,
          `**What is not included** in the price?`,
          `**What are the return and shipping terms?** Ours are on the [shipping and returns page](/shipping-returns/).`,
        ],
        quoteAfter: true,
      },
      {
        heading: `What happens inside the factory`,
        paragraphs: [
          `Each manufacturer has its own process, but the order of work is similar. The steel is checked and prepared, the openings are cut and framed so the shell stays strong, the box is insulated, and the electrical and plumbing runs are installed. Then the interior is finished, the windows and doors are fitted and the home is inspected before it ships. Because each stage happens in the same place, problems are found before the home leaves the workshop, not after it is on your land.`,
          `This is also why a written specification matters so much. It is the list the factory works from and the list you check the delivered home against.`,
        ],
        image: img(MAKERS, '2', `Modern brightly lit factory hall with production lines, machinery and yellow safety markings on the floor`, `A workshop lets one team repeat each stage the same way. Ask how your manufacturer inspects a home before it ships.`),
      },
      {
        heading: `Ready-built homes from our range`,
        paragraphs: [
          `If you want to buy from a manufacturer instead of hiring a builder, these are the current starting prices of the homes we sell. Each is the price of the home itself, before delivery, a foundation, utilities and sales tax. Each home is built to order and is ready to ship ${BUILD_DAYS.min} to ${BUILD_DAYS.max} days after payment. See the [container homes for sale](/shipping-container-homes-for-sale/) category for the full range.`,
        ],
        table: {
          caption: `Container home starting prices`,
          headers: ['Home', 'Type', 'Starting price'],
          rows: [
            ['[Fully equipped 20ft home](/products/fully-equipped-20ft-shipping-container-home/)', '20ft, ready to live in', price('fully-equipped-20ft-shipping-container-home')],
            ['[Custom 40ft container house](/products/custom-40ft-shipping-container-house/)', '40ft, off-grid options', price('custom-40ft-shipping-container-house')],
            ['[20ft pre-assembled home](/products/20ft-pre-assembled-container-home/)', '20ft, off-grid options', price('20ft-pre-assembled-container-home')],
            ['[20ft container cabin](/products/20ft-container-cabin/)', '20ft, cabin', price('20ft-container-cabin')],
            ['[Luxury 40ft prefab house](/products/luxury-40ft-prefab-container-house-with-easy-folding-sandwich-panels/)', '40ft, prefab panels', price('luxury-40ft-prefab-container-house-with-easy-folding-sandwich-panels')],
          ],
        },
        quoteAfter: true,
      },
      {
        heading: `Warning signs when choosing a manufacturer`,
        paragraphs: [`Be careful with any company that:`],
        bulletPoints: [
          `**Will not give a written specification** or a written price.`,
          `**Cannot show real photos** of homes it has built.`,
          `**Asks for full payment** with no contract or timeline.`,
          `**Stays vague about what is included,** such as delivery, insulation or fittings.`,
          `**Pushes you to pay quickly** instead of answering your questions.`,
        ],
      },
      {
        heading: `Prepare your site before the home arrives`,
        paragraphs: [
          `A manufacturer delivers the home, but the land is your job. You will need a level base, access for the truck, and usually a foundation and utilities. Start with the [foundation guide](/guides/shipping-container-home-foundations/) and the [delivery and site prep guide](/guides/shipping-container-delivery-and-site-prep/). Also confirm local rules with your planning office, using our [permits by state guide](/guides/shipping-container-permits-by-state/). This is general information, not legal advice.`,
        ],
      },
      {
        heading: `Compare with other ways to get a container home`,
        paragraphs: [
          `A manufacturer is only one route. If you prefer a local contractor, read the [container home builders guide](/guides/container-home-builders/). If you are weighing kits, see the [container home kits guide](/guides/container-home-kits-for-sale/). To buy directly, our [guide to buying a shipping container home](/guides/buy-shipping-container-home/) shows the three routes side by side.`,
        ],
      },
      {
        heading: `How to get a free quote from us`,
        paragraphs: [`The process is short, and nothing is due until you approve the quote:`],
        bulletPoints: [
          `**Choose a home** from the table above or tell us what you need.`,
          `**Request a free quote** with your delivery ZIP code.`,
          `**We reply in writing,** usually within one business day, with the price, inclusions, build time and delivery.`,
          `**Approve and pay** by bank wire / ACH, Zelle or cryptocurrency. We email the payment details, then we build.`,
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
    featuredProducts: ['fully-equipped-20ft-shipping-container-home', 'custom-40ft-shipping-container-house', '20ft-pre-assembled-container-home', 'luxury-40ft-prefab-container-house-with-easy-folding-sandwich-panels'],
    leadModel: 'container home',
    faqs: [
      {
        question: `What is a container home manufacturer?`,
        answer: `A container home manufacturer builds a complete home from steel containers in a workshop and ships it to you finished. A builder works on your site and a supplier may only sell the container or parts.`,
      },
      {
        question: `How do I choose between container home manufacturers?`,
        answer: `Use the same checklist for each: a written specification, photos of real homes, build time, what the price includes, delivery and payment terms. Compare the answers line by line before you pay a deposit.`,
      },
      {
        question: `Are factory-built container homes better than on-site builds?`,
        answer: `They are usually faster and more controlled, because the work is done under cover and the price is fixed before the work starts. On-site builds allow more custom work. Choose on your budget and your timeline.`,
      },
      {
        question: `How much do ready-built container homes cost?`,
        answer: `Our ready-built homes start at ${price('fully-equipped-20ft-shipping-container-home')} for a fully equipped 20ft home and ${price('custom-40ft-shipping-container-house')} for a custom 40ft house. Delivery, a foundation, utilities, permits and sales tax are extra.`,
      },
      {
        question: `How long does it take to build a container home?`,
        answer: `Each of our homes is built to order and is ready to ship ${BUILD_DAYS.min} to ${BUILD_DAYS.max} days after payment, plus delivery time.`,
      },
    ],
    relatedCategories: ['/shipping-container-homes-for-sale/', '/modular-homes-for-sale/', '/shipping-container-cabins/', '/tiny-house-container-homes/'],
    relatedGuides: ['/guides/container-home-builders/', '/guides/prefabricated-shipping-container-homes/', '/guides/how-much-do-shipping-container-homes-cost/'],
  },
];
