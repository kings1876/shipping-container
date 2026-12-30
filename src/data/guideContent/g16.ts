import { GuidePageData } from '../../types/seo';
import { BUILD_DAYS } from '../../lib/leadTime';
import { img, price } from './helpers';

const KITS = 'container-home-kits-for-sale';
const BUILDERS = 'container-home-builders';

export const GUIDES_GROUP_16: GuidePageData[] = [
  // ------------------------------------------------------------------ 34. CONTAINER HOME KITS (transactional)
  {
    slug: KITS,
    path: `/guides/${KITS}/`,
    category: 'container-homes',
    navLabel: 'Container Home Kits',
    h1: 'Container Home Kits for Sale: What You Get and What It Costs',
    title: 'Container Home Kits for Sale: Prices & Ready-Built Options',
    metaDescription:
      'Container home kits for sale: compare kit, shell and ready-built options with real starting prices, what is included, delivery and a free quote.',
    primaryKeyword: 'container home kits',
    keywordMetrics: '390 / KD 14',
    supportingKeywords: ['shipping container home kits', 'container house kit'],
    publishedDate: '2026-12-28',
    updatedDate: '2026-12-28',
    summary: `People who search for container home kits usually want the same thing: a lower price, a faster start and fewer decisions than a custom build. This guide explains the three ways to get there, from a bare shell to a ready-built home, with the real starting prices we sell at, what a kit price usually leaves out and how to get a free delivered quote.`,
    heroImage: img(KITS, 'hero', 'Dark steel cabin with a pitched roof and solar panels standing among pine trees'),
    keyTakeaways: [
      `A container home kit can mean three very different things: a bare container shell, a self-assembly building or a ready-built prefab home. Compare them on the finished, delivered price.`,
      `Our ready-built container homes start at ${price('fully-equipped-20ft-shipping-container-home')} for a fully equipped 20ft home, and our self-assembly 10ft building starts at ${price('self-assembly-site-offices-10ft-3-3m-x-2-3m')}.`,
      `Ask what a kit price leaves out: delivery, foundation, utilities, permits and sales tax are usually extra.`,
      `Request a free quote with your ZIP code and we confirm the price, inclusions, build time and delivery in writing.`,
    ],
    sections: [
      {
        heading: `What people mean by a container home kit`,
        paragraphs: [
          `The phrase container home kits covers a wide range. To some buyers it means a pile of parts and a set of plans. To others it means a finished home that arrives on a truck and only needs connecting. Both are fair uses of the word, but the price, the skill you need and the time it takes are completely different, so it pays to know which one a seller is offering.`,
          `We sell ready-built homes and buildings, not loose boxes of parts. The nearest thing we have to a kit is our self-assembly site building, and the rest are prefab homes built to order. Everything below is based on what we actually list, with the starting price taken from our current price list.`,
        ],
      },
      {
        heading: `Three ways to start: shell, self-assembly or ready-built`,
        paragraphs: [
          `Most shipping container home kits fall into one of these routes. The table shows where each one starts and who it suits. Prices are the starting price of the item itself, before delivery and sales tax.`,
        ],
        table: {
          caption: `Container home kit options compared`,
          headers: ['Route', 'What you get', 'Starting price', 'Best for'],
          rows: [
            ['Bare shell', `A steel container; you design and finish the inside. See the [used 20ft container](/products/20ft-used-shipping-container/)`, price('20ft-used-shipping-container'), 'Skilled DIY builders'],
            ['Self-assembly building', `[Self-assembly 10ft site office](/products/self-assembly-site-offices-10ft-3-3m-x-2-3m/), a small building you put together on site`, price('self-assembly-site-offices-10ft-3-3m-x-2-3m'), 'Studios, offices, small cabins'],
            ['Ready-built home', `[Fully equipped 20ft home](/products/fully-equipped-20ft-shipping-container-home/), finished off site`, price('fully-equipped-20ft-shipping-container-home'), 'Buyers who want to move in sooner'],
            ['Ready-built home', `[20ft pre-assembled home](/products/20ft-pre-assembled-container-home/), with off-grid options`, price('20ft-pre-assembled-container-home'), 'Guest homes and tiny homes'],
            ['Ready-built home', `[Custom 40ft container house](/products/custom-40ft-shipping-container-house/)`, price('custom-40ft-shipping-container-house'), 'Families who need more space'],
          ],
        },
        quoteAfter: true,
      },
      {
        heading: `Why a kit price is rarely the whole price`,
        paragraphs: [
          `A low kit price looks attractive, and it can be a good deal, but it is only part of the project. Before you compare any container house kit with a finished home, add up what it leaves out:`,
        ],
        bulletPoints: [
          `**Delivery.** A kit or home is heavy and needs a truck. Our delivery is quoted for your ZIP code.`,
          `**A foundation.** Every container home needs a level, stable base. See the [foundation guide](/guides/shipping-container-home-foundations/).`,
          `**Insulation, wiring and plumbing.** A bare shell needs all three before anyone can live in it.`,
          `**Utilities and permits.** Water, power, sewer or septic, and the approvals your area requires.`,
          `**Labour and tools.** Your own time, or a contractor's quote, to finish the build.`,
        ],
        image: img(KITS, '1', `Long black steel house with a timber entrance on a grass lot among bare trees`, `A finished home still needs a prepared base and connected utilities, so budget for site work too.`),
      },
      {
        heading: `Shell route: a container and your own plans`,
        paragraphs: [
          `If you are handy and want the lowest starting price, buy the shell and finish it yourself. A [used 20ft container](/products/20ft-used-shipping-container/) starts at ${price('20ft-used-shipping-container')}, and a [40ft high cube](/products/40ft-high-cube-used-shipping-container/) gives more headroom for insulation. Be honest about the time and skill involved. Cutting openings in the wall weakens the steel unless the frame is reinforced, so read our [how to build a shipping container home guide](/guides/how-to-build-a-shipping-container-home/) and the [building plans guide](/guides/shipping-container-home-plans/) first.`,
        ],
      },
      {
        heading: `Ready-built route: the closest to a turnkey kit`,
        paragraphs: [
          `Many buyers who start by looking for a container house kit end up choosing a ready-built home, because the cutting, framing, insulation and fit-out are already done. Each of our homes is built to order and is ready to ship ${BUILD_DAYS.min} to ${BUILD_DAYS.max} days after payment, plus delivery time. Compare every model in [container homes for sale](/shipping-container-homes-for-sale/), see smaller options in [tiny house container homes](/tiny-house-container-homes/), or look at the design-led [40ft luxury prefab home](/products/luxury-40ft-prefab-container-house-with-easy-folding-sandwich-panels/) from ${price('luxury-40ft-prefab-container-house-with-easy-folding-sandwich-panels')}.`,
          `Specifications vary by unit, so we confirm size, finish and inclusions with you in writing before you pay.`,
        ],
        image: img(KITS, '2', `Narrow white interior of a container home with timber shelves, a kitchen counter and a dining table`, `A ready-built interior arrives finished, which is what many kit buyers are really looking for.`),
      },
      {
        heading: `Check the rules before you buy a kit`,
        paragraphs: [
          `Local zoning and building codes decide whether you can place a container home, and some areas treat a finished home differently from a building kit. Call your planning office before you pay for anything, and read our [permits by state guide](/guides/shipping-container-permits-by-state/) for the questions to ask. This is general information, not legal advice.`,
        ],
      },
      {
        heading: `How to buy a container home kit with a free quote`,
        paragraphs: [`You can start without a phone call. The steps are short:`],
        bulletPoints: [
          `**Choose your route** from the table above: shell, self-assembly or ready-built.`,
          `**Request your free quote** with the button on this page or on a product page. Tell us your delivery ZIP code and what you plan to use it for.`,
          `**We reply with the price, inclusions, build time and delivery** for your ZIP code, usually within one business day.`,
          `**Approve the quote and pay** by bank wire / ACH, Zelle or cryptocurrency. We email the payment details and schedule delivery once payment is received.`,
        ],
        quoteAfter: true,
      },
      {
        heading: `Sales tax, payment and what happens next`,
        paragraphs: [
          `Prices on the site do not include sales tax. Tax is calculated from your delivery ZIP code and added to the quote and payment details we email you. The full policy is on the [shipping and returns page](/shipping-returns/). A member of our sales team will reply from our sales address, usually within one business day. To budget the whole project, read the [container home cost guide](/guides/how-much-do-shipping-container-homes-cost/).`,
        ],
      },
    ],
    featuredProducts: ['fully-equipped-20ft-shipping-container-home', '20ft-pre-assembled-container-home', 'custom-40ft-shipping-container-house', 'self-assembly-site-offices-10ft-3-3m-x-2-3m'],
    leadModel: 'container home',
    faqs: [
      {
        question: `How much do container home kits cost?`,
        answer: `It depends on the route. A used 20ft shell starts at ${price('20ft-used-shipping-container')}, our self-assembly 10ft building at ${price('self-assembly-site-offices-10ft-3-3m-x-2-3m')} and our ready-built homes at ${price('fully-equipped-20ft-shipping-container-home')}. Delivery, a foundation, utilities, permits and sales tax are extra.`,
      },
      {
        question: `Are container home kits cheaper than a ready-built home?`,
        answer: `The starting price is lower, but you add your own labour, materials and time, and a kit rarely includes delivery, a foundation or utilities. Compare the finished, installed cost of each route before you decide.`,
      },
      {
        question: `Can I build a shipping container house kit myself?`,
        answer: `Skilled builders can finish a shell themselves, but cutting openings, insulating and wiring take real skill and may need a licensed trade. Our self-assembly building is simpler than a full house. Check your local rules first.`,
      },
      {
        question: `What does a container house kit usually include?`,
        answer: `It varies widely. Always ask for the inclusions in writing: structure, doors, windows, insulation, wiring, plumbing and delivery. We confirm size, finish and inclusions with you before you pay.`,
      },
      {
        question: `How do I get an exact price for my address?`,
        answer: `Request a free quote with your ZIP code and the home you want. We reply with the price, inclusions, build time and delivery, usually within one business day.`,
      },
    ],
    relatedCategories: ['/shipping-container-homes-for-sale/', '/tiny-house-container-homes/', '/prefab-shipping-container-homes/', '/shipping-containers-for-sale/'],
    relatedGuides: ['/guides/prefabricated-shipping-container-homes/', '/guides/how-to-build-a-shipping-container-home/', '/guides/how-much-do-shipping-container-homes-cost/', '/guides/storage-container-homes/'],
  },

  // ------------------------------------------------------------------ 35. CONTAINER HOME BUILDERS (commercial)
  {
    slug: BUILDERS,
    path: `/guides/${BUILDERS}/`,
    category: 'container-homes',
    navLabel: 'Container Home Builders',
    h1: 'Container Home Builders: How to Choose One and What to Pay',
    title: 'Container Home Builders: How to Choose & What to Pay',
    metaDescription:
      'Comparing container home builders? See the three ways to get a home built, what to ask any builder, real starting prices and how to get a free quote.',
    primaryKeyword: 'container home builders',
    keywordMetrics: '1,900 / KD 11',
    supportingKeywords: ['shipping container home builders', 'container house builders'],
    publishedDate: '2026-12-28',
    updatedDate: '2026-12-28',
    summary: `Choosing between container home builders is mostly a question of who does what: who fabricates the home, who prepares your site and who is responsible when something goes wrong. This guide compares the three ways to get a container home built, lists the questions to ask any builder, shows real starting prices for ready-built homes and explains how to get a free quote from us.`,
    heroImage: img(BUILDERS, 'hero', 'Multi-storey building made from steel shipping containers with balconies, surrounded by green trees'),
    keyTakeaways: [
      `There are three routes: hire a local builder, buy a ready-built home from a fabricator, or build it yourself. Each splits the work and the risk differently.`,
      `Ready-built homes from us start at ${price('fully-equipped-20ft-shipping-container-home')} for a fully equipped 20ft home and ${price('custom-40ft-shipping-container-house')} for a custom 40ft house.`,
      `Ask every builder for a written specification, a timeline, payment terms and a warranty before you pay a deposit.`,
      `Site work (foundation, utilities and permits) is usually separate from the home itself. Get a free quote from us with your ZIP code.`,
    ],
    sections: [
      {
        heading: `What container home builders actually do`,
        paragraphs: [
          `A container home builder turns steel shipping containers into a place to live. That means cutting openings for doors and windows, reinforcing the steel around them, adding insulation, wiring, plumbing and finishes, and in some cases handling delivery and set-up. Not every builder does all of it, which is why two quotes for container home builders can look very different.`,
          `The most important question is where the work happens. Some builders work on your site. Others fabricate the home in a workshop and ship it to you. Off-site fabrication is usually quicker and more controlled, because the work is done under cover with the same crew and tools every time.`,
        ],
      },
      {
        heading: `Three ways to get a container home built`,
        paragraphs: [
          `Most buyers choose one of these routes. The right one depends on your budget, your timeline and how much of the project you want to manage yourself.`,
        ],
        table: {
          caption: `Ways to get a container home built`,
          headers: ['Route', 'Who builds it', 'Strength', 'Watch out for'],
          rows: [
            ['Local builder on site', 'A contractor works on your land', 'One person to deal with locally', 'Weather delays and wide price differences'],
            ['Ready-built home from a fabricator', 'Built in a workshop, then delivered', 'Fixed price and a set build time', 'You arrange the foundation and utilities'],
            ['Do it yourself', 'You, with trades as needed', 'Lowest cash cost', 'Time, skill and rework risk'],
          ],
        },
        image: img(BUILDERS, '1', `Welder in a mask grinding a steel beam with a shower of sparks in a workshop`, `Steel fabrication is skilled work. Ask any builder who does the cutting, welding and reinforcing, and where.`),
      },
      {
        heading: `Ready-built homes: real starting prices`,
        paragraphs: [
          `If you prefer a fabricator who builds the home off site, these are the current starting prices of the homes we sell. They are the depot price of the home itself, before delivery, foundation, utilities and sales tax. Delivery is quoted for your ZIP code. For a full budget, see the [container home cost guide](/guides/how-much-do-shipping-container-homes-cost/).`,
        ],
        table: {
          caption: `Container home starting prices`,
          headers: ['Home', 'Type', 'Starting price'],
          rows: [
            ['[Fully equipped 20ft home](/products/fully-equipped-20ft-shipping-container-home/)', '20ft, ready to live in', price('fully-equipped-20ft-shipping-container-home')],
            ['[Custom 40ft container house](/products/custom-40ft-shipping-container-house/)', '40ft, off-grid options', price('custom-40ft-shipping-container-house')],
            ['[20ft pre-assembled home](/products/20ft-pre-assembled-container-home/)', '20ft, off-grid options', price('20ft-pre-assembled-container-home')],
            ['[20ft modified container house](/products/20ft-modified-container-house/)', '20ft, modified build', price('20ft-modified-container-house')],
            ['[Luxury 40ft prefab house](/products/luxury-40ft-prefab-container-house-with-easy-folding-sandwich-panels/)', '40ft, luxury prefab', price('luxury-40ft-prefab-container-house-with-easy-folding-sandwich-panels')],
          ],
        },
        quoteAfter: true,
      },
      {
        heading: `Questions to ask any container house builder`,
        paragraphs: [
          `Whether you hire a local crew or buy from a fabricator, put these questions to every one of the container house builders on your list, and ask for the answers in writing:`,
        ],
        bulletPoints: [
          `**What exactly is included?** Structure, insulation, wiring, plumbing, windows, doors, fixtures and finishes, listed line by line.`,
          `**How are the openings reinforced?** Cutting steel weakens a container unless it is framed properly.`,
          `**What is the timeline?** Our homes are built to order and ready to ship ${BUILD_DAYS.min} to ${BUILD_DAYS.max} days after payment, plus delivery time.`,
          `**What are the payment terms?** Know when money is due and what you receive at each step.`,
          `**What does the warranty cover,** and who do you call if something goes wrong?`,
          `**Who handles the site?** Foundation, utilities, permits and set-down are often separate jobs.`,
        ],
        image: img(BUILDERS, '2', `Stacked yellow and blue steel containers with rows of small square windows`, `A builder should be able to show finished openings, framing and weather sealing, not only photos of the outside.`),
      },
      {
        heading: `Red flags when comparing builders`,
        paragraphs: [
          `A few warning signs are worth watching for. A price with no written specification, a request for a large deposit before any paperwork, vague timelines, or pressure to decide quickly are all reasons to slow down. So is a builder who cannot explain how local permits and inspections will be handled. Good builders welcome detailed questions, because clear answers protect them as well as you.`,
        ],
      },
      {
        heading: `Permits, foundations and utilities are a separate job`,
        paragraphs: [
          `Even the best container home builders cannot make local rules disappear. Zoning, building codes and inspections decide where a home can go and what approvals you need. Read our [permits by state guide](/guides/shipping-container-permits-by-state/) and call your local planning office early. The home also needs a level base, so see the [foundation guide](/guides/shipping-container-home-foundations/), and plan water, power and sewer or septic before delivery day. This is general information, not legal advice.`,
        ],
      },
      {
        heading: `Where to see more options before you choose`,
        paragraphs: [
          `Compare styles in the [container home ideas guide](/guides/shipping-container-home-ideas/), see what ready-made means in our [prefabricated container homes guide](/guides/prefabricated-shipping-container-homes/), and look at bespoke work in the [custom container homes guide](/guides/custom-shipping-container-homes/). Buying in Texas? Our [container homes Texas guide](/guides/container-homes-texas/) covers local points, and you can browse every model in [container homes for sale](/shipping-container-homes-for-sale/).`,
        ],
      },
      {
        heading: `How to get your container home built with a free quote`,
        paragraphs: [`Working with us is simple, and we confirm the details with you first:`],
        bulletPoints: [
          `**Pick a home** from the table above, or tell us what you need.`,
          `**Request a free delivered quote** with your ZIP code. We confirm the price, inclusions, build time and delivery in writing.`,
          `**Approve the quote and pay** by bank wire / ACH, Zelle or cryptocurrency. We email the payment details.`,
          `**We build and deliver** the home from our Houston, TX base, then you set it on your prepared foundation.`,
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
    featuredProducts: ['fully-equipped-20ft-shipping-container-home', 'custom-40ft-shipping-container-house', '20ft-pre-assembled-container-home', 'luxury-40ft-prefab-container-house-with-easy-folding-sandwich-panels'],
    leadModel: 'container home',
    faqs: [
      {
        question: `How do I choose between container home builders?`,
        answer: `Compare the written specification, timeline, payment terms and warranty of each, and ask who handles the foundation, utilities and permits. A builder who answers these clearly and in writing is a good sign.`,
      },
      {
        question: `How much do container home builders charge?`,
        answer: `Prices vary a lot with size, finish and location. Our ready-built homes start at ${price('fully-equipped-20ft-shipping-container-home')} for a fully equipped 20ft home and ${price('custom-40ft-shipping-container-house')} for a custom 40ft house. Delivery, foundation, utilities, permits and sales tax are extra.`,
      },
      {
        question: `Is it better to hire a local builder or buy a ready-built home?`,
        answer: `A local builder gives you one contact near your site, while a ready-built home has a fixed price and build time and is made in a workshop. Many buyers get quotes for both and compare the finished cost.`,
      },
      {
        question: `How long does a container home take to build?`,
        answer: `Each of our homes is built to order and ready to ship ${BUILD_DAYS.min} to ${BUILD_DAYS.max} days after payment, plus delivery time. A site build by a local crew usually takes longer and depends on weather and permits.`,
      },
      {
        question: `How do I get an exact price for my address?`,
        answer: `Request a free quote with your ZIP code and the home you want. We reply with the price, inclusions, build time and delivery, usually within one business day.`,
      },
    ],
    relatedCategories: ['/shipping-container-homes-for-sale/', '/prefab-shipping-container-homes/', '/tiny-house-container-homes/', '/shipping-containers-for-sale/'],
    relatedGuides: ['/guides/custom-shipping-container-homes/', '/guides/shipping-container-permits-by-state/', '/guides/how-much-do-shipping-container-homes-cost/'],
  },
];
