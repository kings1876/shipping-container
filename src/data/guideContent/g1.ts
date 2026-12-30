import { GuidePageData } from '../../types/seo';
import { DELIVERY_RATES, US_STATES, deliveryStates } from '../deliveryRates';
import { SIZES } from '../sizes';
import { PUBLISHED, UPDATED, catFrom, img, price } from './helpers';

const usd = (n: number) => `$${n.toLocaleString('en-US')}`;
const delivery = (code: string) => (DELIVERY_RATES[code] === 0 ? 'Free' : usd(DELIVERY_RATES[code]));

/** Every state we deliver to, three states per table row, cheapest delivery first. */
const stateCodes = deliveryStates().sort((a, b) => DELIVERY_RATES[a] - DELIVERY_RATES[b] || US_STATES[a].localeCompare(US_STATES[b]));
const stateRows = (() => {
  const rows: string[][] = [];
  for (let i = 0; i < stateCodes.length; i += 3) {
    const row: string[] = [];
    for (const c of stateCodes.slice(i, i + 3)) row.push(US_STATES[c], delivery(c));
    while (row.length < 6) row.push('', '');
    rows.push(row);
  }
  return rows;
})();
const paidRates = stateCodes.map((c) => DELIVERY_RATES[c]).filter((n) => n > 0);
const cheapestPaid = usd(Math.min(...paidRates));
const dearest = usd(Math.max(...paidRates));

const SIZES_SLUG = 'shipping-container-sizes';
const COST_SLUG = 'shipping-container-cost';
const HOMECOST_SLUG = 'how-much-do-shipping-container-homes-cost';

export const GUIDES_GROUP_1: GuidePageData[] = [
  // ------------------------------------------------------------------ 1. SIZES
  {
    slug: SIZES_SLUG,
    path: `/guides/${SIZES_SLUG}/`,
    category: 'sizing-pricing',
    navLabel: 'Shipping Container Sizes',
    h1: 'Shipping Container Sizes and Dimensions: The Complete Guide',
    title: 'Shipping Container Sizes: Dimensions, Weights & Uses',
    metaDescription:
      'Shipping container sizes explained: 10ft, 20ft, 40ft and 40ft high cube dimensions, door openings, weights and which size fits your job.',
    primaryKeyword: 'shipping container sizes',
    keywordMetrics: '5,400 / KD 0',
    supportingKeywords: ['shipping container dimensions', 'standard shipping container sizes'],
    publishedDate: PUBLISHED,
    updatedDate: UPDATED,
    summary: `Shipping container sizes come down to four choices: 10ft, 20ft, 40ft and 40ft high cube. This guide gives the exact dimensions, door openings, weights and capacity of each, then helps you pick the size that fits your space, your budget and your truck access.`,
    heroImage: img(SIZES_SLUG, 'hero', 'Close-up of the doors on a stack of colorful steel shipping containers'),
    keyTakeaways: [
      `Every standard container is 8 feet wide. Only the length (10, 20 or 40 feet) and the height (8'6" or 9'6") change.`,
      `A 20ft container is the best all-round size. A 40ft gives double the space and usually costs less per cubic foot.`,
      `High cube containers are one foot taller and are the usual choice for homes, offices and workshops.`,
      `Plan for the outside dimensions on your site, and the inside dimensions for what you are storing.`,
    ],
    sections: [
      {
        heading: `Standard shipping container sizes at a glance`,
        paragraphs: [
          `Shipping container sizes are standardized worldwide under ISO rules, which is why a box built in one country fits the ships, cranes and trucks of every other. In the United States you will see four standard shipping container sizes for sale: 10ft, 20ft, 40ft and 40ft high cube. The 20ft and 40ft are the global workhorses. The 10ft is a small-site specialty, and the high cube is the 40ft with an extra foot of height.`,
          `The table below lists the shipping container dimensions that matter when you are planning a pad, a delivery or a conversion, along with the starting price of a used unit in each size.`,
        ],
        table: {
          caption: `Shipping container dimensions, capacity and starting prices`,
          headers: ['Size', 'Outside (L × W × H)', 'Inside (L × W × H)', 'Door opening', 'Capacity', 'Empty weight', 'Used from'],
          rows: [
            ['10ft', SIZES['10'].extDimensions, SIZES['10'].intDimensions, SIZES['10'].doorOpening, SIZES['10'].cubicVolume, SIZES['10'].tareWeight, price('10ft-used-shipping-container')],
            ['20ft', SIZES['20'].extDimensions, SIZES['20'].intDimensions, SIZES['20'].doorOpening, SIZES['20'].cubicVolume, SIZES['20'].tareWeight, price('20ft-used-shipping-container')],
            ['40ft', SIZES['40'].extDimensions, SIZES['40'].intDimensions, SIZES['40'].doorOpening, SIZES['40'].cubicVolume, SIZES['40'].tareWeight, price('40ft-used-shipping-container')],
            ['40ft high cube', SIZES['40hc'].extDimensions, SIZES['40hc'].intDimensions, SIZES['40hc'].doorOpening, SIZES['40hc'].cubicVolume, SIZES['40hc'].tareWeight, price('40ft-high-cube-used-shipping-container')],
          ],
        },
        image: img(SIZES_SLUG, '1', `Diagram comparing 10ft, 20ft, 40ft and 40ft high cube shipping containers drawn to scale next to a 6 ft person`, `The four standard sizes drawn to the same scale.`),
      },
      {
        heading: `Shipping container dimensions: why every box is 8 feet wide`,
        paragraphs: [
          `Every ISO container shares the same 8-foot outside width, so ships, rail cars and semi trailers can all lock onto the same corner castings. The corrugated steel walls and the plywood floor take a few inches, so the usable inside width is about 7'8". Always measure your cargo against the inside dimensions and your site against the outside ones.`,
          `The door opening is smaller than the inside of the box. A standard door is about 7'8" wide and 7'5" high, and a high cube door is about 8'5" high. If you plan to move a sofa, a pallet jack or a forklift through the doors, check the door opening first, not the inside height.`,
          `Weight matters for delivery, not for storage. An empty 20ft weighs roughly 5,000 lb and an empty 40ft roughly 8,000 to 9,000 lb. The truck that brings it needs room to tilt and slide the box off, which is why [delivery and site prep](/guides/shipping-container-delivery-and-site-prep/) deserves a look before you order.`,
        ],
      },
      {
        heading: `10ft containers: when small is the right call`,
        paragraphs: [
          `A 10ft container has about 80 square feet of floor and 560 cubic feet of space. It fits narrow driveways, backyards and jobsites where a 20ft will not turn in. It is a popular size for tool storage, seasonal gear and small shop conversions, and it can be placed by smaller trucks.`,
          `The trade-off is price per square foot. A 10ft usually costs more per cubic foot than a 20ft, so only choose it when the site genuinely cannot take a longer box. Browse the full range of [10ft shipping containers for sale](/10ft-shipping-containers-for-sale/) to compare grades and doors.`,
        ],
      },
      {
        heading: `20ft containers: the all-round size`,
        paragraphs: [
          `The 20ft is the most common size we sell, and the one most buyers should start with. It gives 160 square feet outside, about 1,172 cubic feet inside, and roughly the footprint of a single parking space. That is enough for the contents of a two-bedroom home, a small workshop or a jobsite lockup, and it is still easy to deliver on a standard tilt-bed truck.`,
          `Standard height (8'6") is the default for storage. If you want insulation, a ceiling and wiring inside, a 20ft high cube keeps more headroom afterward. A [used 20ft container](/products/20ft-used-shipping-container/) is the usual starting point. See current [20ft shipping containers for sale](/20ft-shipping-containers-for-sale/) starting at ${catFrom('/20ft-shipping-containers-for-sale/')}.`,
        ],
        quoteAfter: true,
      },
      {
        heading: `40ft containers and 40ft high cube: the extra space`,
        paragraphs: [
          `A 40ft container has 320 square feet outside and about 2,390 cubic feet inside. It costs more than a 20ft in total but holds double the volume, so the cost per cubic foot is lower. It suits vehicles, bulk inventory, long equipment and large conversions. The catch is access: it needs a longer, straighter approach and more turning room.`,
          `The 40ft high cube adds one foot of height (9'6" outside, about 8'10" inside) for around 2,700 cubic feet. The extra headroom is the reason it is the most popular base for homes, offices and workshops. If you are heading that way, read how [container home plans](/guides/shipping-container-home-plans/) use the 8-foot grid before you pick a size. Current [40ft high cube containers](/40ft-high-cube-shipping-containers-for-sale/) start at ${catFrom('/40ft-high-cube-shipping-containers-for-sale/')}.`,
        ],
        image: img(SIZES_SLUG, '2', `Stacks of 20ft and 40ft steel shipping containers in a container yard on a sunny day`, `20ft and 40ft containers side by side in a yard.`),
      },
      {
        heading: `Common mistakes when choosing a container size`,
        paragraphs: [
          `Most size regrets come from a handful of avoidable mistakes. Check this list before you order.`,
        ],
        bulletPoints: [
          `**Measuring only the outside.** Cargo, shelving and doorways are limited by the inside dimensions and the door opening, which are smaller than the outside figures.`,
          `**Forgetting delivery access.** A 40ft container needs a longer, straighter approach than a 20ft. Walk the route before you decide, and read the [delivery guide](/guides/shipping-container-delivery-and-site-prep/).`,
          `**Ignoring height for a conversion.** Insulation, a subfloor and a ceiling can cost a standard container about a foot of headroom. For a build, price a high cube.`,
          `**Buying two small boxes instead of one large one.** Two 20ft containers usually cost more than a single 40ft and need two deliveries and two pads.`,
          `**Buying too small to save money.** Running out of space later means paying for another delivery. If the site allows it, buy the size you will grow into.`,
        ],
      },
      {
        heading: `How much space do you actually need?`,
        paragraphs: [
          `Use these rules of thumb to pick a size quickly, then confirm with a quote for your ZIP code:`,
        ],
        bulletPoints: [
          `**Pallets:** a 20ft holds about 10 standard 40" x 48" pallets on the floor, and a 40ft holds about 20.`,
          `**Parking and footprint:** a 20ft takes about the space of one car, and a 40ft about two. Add room around it for doors and access.`,
          `**Conversions:** choose a high cube if you want a finished ceiling height above 8 feet after insulation and flooring.`,
          `**Tight access:** if the delivery route is narrow, a 10ft or 20ft may be the only size a truck can place.`,
          `**Future plans:** if you might expand, buy the larger size now. Moving a second container later costs another delivery.`,
        ],
      },
    ],
    featuredProducts: ['10ft-one-trip-shipping-container', '20ft-used-shipping-container', '40ft-used-shipping-container', '40ft-high-cube-used-shipping-container'],
    leadModel: '20ft shipping container',
    faqs: [
      {
        question: `What are the standard shipping container sizes?`,
        answer: `The standard shipping container sizes are 10ft, 20ft, 40ft and 40ft high cube. All are 8 feet wide. Standard height is 8'6" and high cube height is 9'6". The 20ft and 40ft are by far the most common.`,
      },
      {
        question: `How big is a 20ft shipping container inside?`,
        answer: `A 20ft shipping container measures about 19'4" long, 7'8" wide and 7'10" high inside, which is about 1,172 cubic feet. The door opening is about 7'8" wide and 7'5" high.`,
      },
      {
        question: `Is a 40ft high cube worth the extra cost?`,
        answer: `Yes if you plan to insulate and finish the inside, because the extra foot of height keeps comfortable headroom afterward. For plain storage, a standard 40ft is usually enough and costs less. Compare current prices on our [40ft high cube page](/40ft-high-cube-shipping-containers-for-sale/).`,
      },
      {
        question: `How much does a shipping container weigh?`,
        answer: `An empty 20ft weighs roughly 5,000 lb and an empty 40ft roughly 8,000 to 9,000 lb. Weight matters for delivery, since the truck and any crane must be able to handle it.`,
      },
    ],
    relatedCategories: [
      '/20ft-shipping-containers-for-sale/',
      '/40ft-shipping-containers-for-sale/',
      '/40ft-high-cube-shipping-containers-for-sale/',
      '/10ft-shipping-containers-for-sale/',
    ],
    relatedGuides: ['/guides/shipping-container-cost/', '/guides/20-foot-shipping-container-for-sale/', '/guides/40-foot-shipping-container-for-sale/', '/guides/shipping-container-delivery-and-site-prep/', '/guides/10-foot-shipping-container-for-sale/', '/guides/40ft-high-cube-shipping-container/', '/guides/53-foot-shipping-container-for-sale/'],
  },

  // ------------------------------------------------------------------ 2. COST
  {
    slug: COST_SLUG,
    path: `/guides/${COST_SLUG}/`,
    category: 'sizing-pricing',
    navLabel: 'Shipping Container Cost',
    h1: 'Shipping Container Price: What a Container Really Costs in 2026',
    title: 'Shipping Container Price & Cost: What You Will Pay (2026)',
    metaDescription:
      'How much does a shipping container cost? Real starting prices for 10ft, 20ft and 40ft units, new vs used, and what delivery adds. Get a free quote.',
    primaryKeyword: 'shipping container price',
    keywordMetrics: '1,900 / KD 2',
    supportingKeywords: ['how much do used shipping containers cost', 'price 20 foot shipping container'],
    publishedDate: PUBLISHED,
    updatedDate: UPDATED,
    summary: `The shipping container price you pay depends on four things: size, grade, location and delivery. This guide shows real starting prices from our current catalog, explains what moves them up or down, and shows you how to avoid paying more than you need to.`,
    heroImage: img(COST_SLUG, 'hero', 'Tall stack of orange, yellow and green shipping containers in a yard'),
    keyTakeaways: [
      `A used 20ft container starts at ${price('20ft-used-shipping-container')} and a used 40ft at ${price('40ft-used-shipping-container')}. One-trip (new) units cost noticeably more.`,
      `Grade is the biggest price lever: wind-and-watertight is cheapest, cargo-worthy costs more, and one-trip costs the most.`,
      `The price you see is the depot price. Delivery is quoted separately for your ZIP code.`,
      `A free delivered quote shows the full out-the-door price before you commit.`,
    ],
    sections: [
      {
        heading: `Shipping container price by size and grade`,
        paragraphs: [
          `A shipping container price is really a set of prices, one for each size and grade. These are the current starting prices from our catalog, last checked in December 2026. They are depot prices for the container itself, so delivery is extra and is quoted for your address.`,
        ],
        table: {
          caption: `Current starting prices by size and grade`,
          headers: ['Container', 'Grade', 'Starting price', 'Best for'],
          rows: [
            ['10ft', 'Used', price('10ft-used-shipping-container'), 'Tight sites and tool storage'],
            ['10ft', 'One-trip (new)', price('10ft-one-trip-shipping-container'), 'Small shops and clean conversions'],
            ['20ft', 'Used wind & watertight', price('20ft-used-shipping-container'), 'Everyday storage'],
            ['20ft', 'Cargo-worthy', price('20ft-cargo-worthy-shipping-container'), 'Storage you may move or ship later'],
            ['20ft', 'One-trip (new)', price('20ft-one-trip-shipping-container'), 'Offices, cabins and workshops'],
            ['40ft', 'Used wind & watertight', price('40ft-used-shipping-container'), 'Vehicles and bulk storage'],
            ['40ft', 'One-trip (new)', price('40ft-one-trip-shipping-container'), 'Large conversions'],
            ['40ft high cube', 'Used', price('40ft-high-cube-used-shipping-container'), 'Budget homes and shops'],
            ['40ft high cube', 'One-trip (new)', price('40ft-high-cube-one-trip-shipping-container'), 'Premium homes and offices'],
          ],
        },
      },
      {
        heading: `What drives the shipping container price`,
        paragraphs: [
          `Four things set the price of any container, and understanding them tells you where you can save.`,
        ],
        bulletPoints: [
          `**Size:** a 40ft costs more than a 20ft in total, but less per cubic foot. See the [size guide](/guides/shipping-container-sizes/) for exact capacities.`,
          `**Grade:** one-trip containers are nearly new, cargo-worthy ones carry a structural certification, and wind-and-watertight ones are the budget choice. The [grades guide](/guides/shipping-container-grades-explained/) explains each.`,
          `**Location and supply:** containers are cheaper near ports and more expensive inland, and prices move with import volumes and steel costs.`,
          `**Modifications:** doors, windows, insulation and wiring add cost quickly. Start from a plain box unless you need the build.`,
        ],
        image: img(COST_SLUG, '1', `Blue shipping container being hauled on a red semi truck along a road`, `Delivery is quoted separately because it depends on distance and site access.`),
      },
      {
        heading: `How much do used shipping containers cost?`,
        paragraphs: [
          `If you are asking how much used shipping containers cost, the honest answer is a range. A used wind-and-watertight 20ft starts at ${price('20ft-used-shipping-container')}, and a used 40ft starts at ${price('40ft-used-shipping-container')}. A cargo-worthy 20ft costs more at ${price('20ft-cargo-worthy-shipping-container')} because it has passed a structural survey.`,
          `Used containers are usually the right buy for stationary storage on your own property. Look at current [used shipping containers for sale](/used-shipping-containers-for-sale/), and read the [buying checklist](/guides/buying-a-used-shipping-container-checklist/) before you pay a deposit.`,
        ],
        quoteAfter: true,
      },
      {
        heading: `Price 20 foot shipping container: used or one-trip?`,
        paragraphs: [
          `People who search for "price 20 foot shipping container" usually want one number, but it depends on grade. A [used 20ft container](/products/20ft-used-shipping-container/) starts at ${price('20ft-used-shipping-container')}, and a [one-trip 20ft](/products/20ft-one-trip-shipping-container/) starts at ${price('20ft-one-trip-shipping-container')}. A used 20ft is plenty for most storage jobs. Pay for one-trip only when appearance, paint or conversion work matters, since the steel is straighter and there is less rust to treat.`,
          `Compare all current [20ft shipping containers for sale](/20ft-shipping-containers-for-sale/) side by side, including roll-up door and high cube versions.`,
        ],
      },
      {
        heading: `What is not in the shipping container price`,
        paragraphs: [
          `The price on a listing buys the container at the depot. Several other costs can sit on top, and a good quote lists them one by one so you can compare offers honestly:`,
        ],
        bulletPoints: [
          `**Delivery:** quoted for your ZIP code and your site access.`,
          `**Site preparation:** a level gravel or block pad, and any clearing so the truck can reach it.`,
          `**Sales tax:** where it applies, it varies by state and locality.`,
          `**Extras:** a lock box, paint, vents, shelving or doors in a different position.`,
          `**Permits:** some areas require approval to place a container, as the [permits guide](/guides/shipping-container-permits-by-state/) explains.`,
        ],
      },
      {
        heading: `A worked example: a 20ft storage container end to end`,
        paragraphs: [
          `Take a buyer who needs a weather-tight box for tools and equipment on a rural lot. They choose a used wind-and-watertight 20ft at ${price('20ft-used-shipping-container')}. They add delivery to their ZIP code, a few loads of gravel for a level pad, and a lock box. We quote the container and the delivery together, so the buyer sees the full delivered figure before committing.`,
          `The pad and lock box are the buyer's own small costs, and they are modest next to the container. Buyers who skip the pad often pay for a second visit, so a prepared site is the cheapest part of the whole job to get right.`,
        ],
      },
      {
        heading: `What delivery adds to the cost`,
        paragraphs: [
          `Delivery is the part buyers forget. It is priced by distance and by how hard the site is to reach, so two buyers of the same container can pay different totals. A long straight driveway on level ground is cheap to serve, while a tight lot that needs a crane costs more.`,
          `The table below shows our delivery price per container to every state we serve, from our Houston, TX yard. Find your state and add that figure to the container price above to get your total before sales tax. Your quote confirms the exact cost for your ZIP code and site. Read [delivery and site prep](/guides/shipping-container-delivery-and-site-prep/) to see what the driver needs, so nothing surprises you on the day.`,
        ],
        table: {
          caption: `Delivery price per container by state, cheapest first`,
          headers: ['State', 'Delivery', 'State', 'Delivery', 'State', 'Delivery'],
          rows: stateRows,
        },
        image: img(COST_SLUG, '2', `Rows of yellow and red steel shipping containers stacked in a yard`, `Containers waiting for dispatch at a yard.`),
      },
      {
        heading: `Questions to ask before you pay`,
        paragraphs: [
          `Two quotes for the same container can hide very different terms. Ask these questions so you compare like with like:`,
        ],
        bulletPoints: [
          `Is the price delivered to my address, or only at the depot?`,
          `What grade is it, and is that grade written on the quote?`,
          `Can I see dated photos of the actual unit, including the doors and the floor?`,
          `Which yard will it ship from, and how long will delivery take?`,
          `What deposit is required, and is it refundable if the order is cancelled?`,
          `Are there any fees for a crane, a long carry or a difficult site?`,
        ],
      },
      {
        heading: `How to pay less without cutting corners`,
        paragraphs: [`These habits keep the total down:`],
        bulletPoints: [
          `Match the grade to the job. Do not buy one-trip for plain storage.`,
          `Prepare a level pad and a clear approach before delivery, so the truck does not wait or return.`,
          `Ask for a delivered quote instead of comparing depot prices alone.`,
          `Be wary of a price far below the rest. Verify the seller, the location of the actual unit, and get photos before sending money.`,
        ],
      },
    ],
    featuredProducts: ['20ft-used-shipping-container', '20ft-one-trip-shipping-container', '40ft-used-shipping-container', '40ft-one-trip-shipping-container'],
    leadModel: '20ft shipping container',
    faqs: [
      {
        question: `What is the average price of a shipping container?`,
        answer: `Prices vary by size and grade. In our catalog a used 20ft starts at ${price('20ft-used-shipping-container')}, a used 40ft at ${price('40ft-used-shipping-container')}, and one-trip units cost more. Delivery is quoted separately.`,
      },
      {
        question: `Is the shipping container price negotiable?`,
        answer: `The depot price is a starting price. The final price depends on delivery distance, site access and quantity, so ask for a delivered quote and mention if you are buying more than one.`,
      },
      {
        question: `Why do shipping container prices change?`,
        answer: `Container prices move with steel costs, import volumes and regional supply. They are usually lower near ports and higher inland.`,
      },
      {
        question: `How much does a 40 foot container cost?`,
        answer: `In our catalog a used 40ft starts at ${price('40ft-used-shipping-container')} and a one-trip (new) 40ft at ${price('40ft-one-trip-shipping-container')}. A 40ft high cube, which is one foot taller, starts at ${price('40ft-high-cube-used-shipping-container')} used and ${price('40ft-high-cube-one-trip-shipping-container')} one-trip. These are container prices before delivery and sales tax.`,
      },
      {
        question: `How much does it cost to ship a 40 foot container?`,
        answer: `Delivery is priced per state from our Houston, TX yard. It is free to Texas and runs from ${cheapestPaid} to ${dearest} across the other states we serve, as the table above shows. Your quote confirms the exact figure for your ZIP code and site access.`,
      },
      {
        question: `Is it cheaper to buy a shipping container or build a shed?`,
        answer: `It depends on the size and finish. A used 20ft starts at ${price('20ft-used-shipping-container')} for 160 square feet of steel, lockable storage that arrives ready to use, with no construction. A site-built shed needs materials, labor and sometimes a permit, so get a quote for the same floor area and compare the delivered total.`,
      },
      {
        question: `Do you rent containers?`,
        answer: `No. Steelridge Containers is sales only. You buy the container outright and own it.`,
      },
    ],
    relatedCategories: ['/shipping-containers-for-sale/', '/used-shipping-containers-for-sale/', '/new-shipping-containers-for-sale/'],
    relatedGuides: ['/guides/shipping-container-sizes/', '/guides/one-trip-vs-used-shipping-containers/', '/guides/how-much-is-a-shipping-container-to-buy/', '/guides/second-hand-shipping-containers-for-sale/', '/guides/sea-containers-for-sale/'],
  },

  // ------------------------------------------------------------------ 3. HOME COST
  {
    slug: HOMECOST_SLUG,
    path: `/guides/${HOMECOST_SLUG}/`,
    category: 'container-homes',
    navLabel: 'Container Home Costs',
    h1: 'How Much Are Shipping Container Homes? A Full Cost Breakdown',
    title: 'How Much Are Shipping Container Homes? 2026 Cost Guide',
    metaDescription: `How much are shipping container homes? Prices from ${price('custom-20ft-shipping-container-house')} for a 20ft unit, plus site work, utilities and permits to budget.`,
    primaryKeyword: 'how much are shipping container homes',
    keywordMetrics: '480 / KD 7',
    supportingKeywords: ['shipping container home price', 'how much does a shipping container home cost'],
    publishedDate: PUBLISHED,
    updatedDate: UPDATED,
    summary: `How much are shipping container homes? The unit itself ranges from about ${price('custom-20ft-shipping-container-house')} for a basic 20ft house to well over $90,000 for a multi-bedroom villa, and the finished total depends on site work, utilities and permits. This guide breaks the budget into the parts you will actually pay for.`,
    heroImage: img(HOMECOST_SLUG, 'hero', 'Black steel container home with a rooftop deck and warm lighting under large oak trees'),
    keyTakeaways: [
      `The container home price on a listing is for the home itself. Foundation, delivery, utilities and permits come on top.`,
      `A basic 20ft house starts at ${price('custom-20ft-shipping-container-house')}, a 40ft prefab at ${price('40ft-luxury-good-quality-prefab-modern-container-home')}, and a 3-bedroom villa at ${price('luxury-3-bedroom-prefabricated-modular-container-home-villa')}.`,
      `Shell-only units cost least but need the most finishing work. Turnkey units cost more and arrive nearly ready.`,
      `Keep a contingency fund. Site conditions are the most common source of surprise costs.`,
    ],
    sections: [
      {
        heading: `How much are shipping container homes? The short answer`,
        paragraphs: [
          `The shipping container home price depends mostly on how finished the unit is when it arrives. A basic 20ft container house starts at ${price('custom-20ft-shipping-container-house')}. A fully equipped 20ft home is ${price('fully-equipped-20ft-shipping-container-home')}. A 40ft ready-made villa design is ${price('40ft-ready-made-villa-design-container-house')}, and a 3-bedroom modular villa is ${price('luxury-3-bedroom-prefabricated-modular-container-home-villa')}.`,
          `So how much does a shipping container home cost in total? Take the price of the home, then add the items in the budget section below. Those extras depend on your land, your utilities and your local rules, and they can be as large as the home itself on a difficult site. A good first step is to look at a finished unit such as our [20ft container house](/products/custom-20ft-shipping-container-house/) and price your site work around it.`,
        ],
        table: {
          caption: `Starting prices for container homes in our catalog`,
          headers: ['Home', 'What it is', 'Starting price'],
          rows: [
            ['20ft house', 'Custom single-container house', price('custom-20ft-shipping-container-house')],
            ['20ft fully equipped home', 'Single container with fittings', price('fully-equipped-20ft-shipping-container-home')],
            ['40ft ready-made villa', 'Single 40ft villa-style house', price('40ft-ready-made-villa-design-container-house')],
            ['2 bedroom refurbished home', 'Multi-room refurbished container home', price('2-bedroom-refurbished-shipping-container-home')],
            ['3 bedroom modular villa', 'Multi-module family home', price('luxury-3-bedroom-prefabricated-modular-container-home-villa')],
          ],
        },
        image: img(HOMECOST_SLUG, '1', `Narrow white-paneled kitchen and dining space inside a converted container home`, `A finished interior is the part of the budget that varies most.`),
      },
      {
        heading: `Shell versus turnkey: what you are paying for`,
        paragraphs: [
          `A **shell** is the steel box with openings cut and reinforced. It is the cheapest start, and you or a builder finish everything inside. A **turnkey** or prefab home arrives with insulation, wiring, plumbing and interior finishes already done, so you mainly need a foundation and utility hookups.`,
          `Shells suit buyers with a builder and time. Turnkey units suit buyers who want a predictable total and a short timeline. See the full range of [container homes for sale](/shipping-container-homes-for-sale/) and [prefab container homes](/prefab-shipping-container-homes/) to compare what is included at each price.`,
          `So how much are shipping container homes that arrive ready to live in? The finished units in our catalog start at ${price('fully-equipped-20ft-shipping-container-home')} for a fully equipped 20ft home and rise with size, finish and the number of modules. The price you pay for a turnkey unit is higher, but it replaces a long list of separate contractors and materials.`,
        ],
        quoteAfter: true,
      },
      {
        heading: `Costs on top of the home itself`,
        paragraphs: [
          `Almost every project has the same list of extras. None of them is in the price of the unit, so plan for each one:`,
        ],
        bulletPoints: [
          `**Land and site work:** clearing, grading and a driveway the delivery truck can use.`,
          `**Foundation:** piers, strip footings or a slab. See the [foundation guide](/guides/shipping-container-home-foundations/).`,
          `**Delivery and crane:** priced by distance and site access, and quoted for your ZIP code.`,
          `**Utilities:** electrical service, water, and a septic system or sewer connection where there is no city service.`,
          `**Permits and engineering:** building permits, plan review and any engineer sign-off. Rules vary by location, as explained in the [permits guide](/guides/shipping-container-permits-by-state/).`,
          `**Finishing and furnishing:** flooring, cabinets, fixtures and appliances if the unit is not turnkey.`,
        ],
        image: img(HOMECOST_SLUG, '2', `Worker fitting insulation between wall studs during a home build`, `Insulation and interior finishing are where shell-only builds spend the most time and money.`),
      },
      {
        heading: `Shipping container home price: what changes it`,
        paragraphs: [
          `Four factors move the shipping container home price more than anything else. **Size** raises the cost with every extra container. **Finish level** is the gap between a shell and a turnkey unit. **Location** changes delivery, labor and permit costs. **Design complexity**, such as stacked levels, large glass walls and cantilevers, adds engineering and welding.`,
          `For a small first project, a single high cube is the most efficient shape. The [plans guide](/guides/shipping-container-home-plans/) shows how one 40ft module becomes a studio or one-bedroom home.`,
        ],
      },
      {
        heading: `Example budgets: three kinds of container home project`,
        paragraphs: [
          `The same price list produces very different projects. These three outlines show which items to include for each, using the starting prices above.`,
        ],
        bulletPoints: [
          `**A guest house or backyard office (one 20ft):** the unit from ${price('custom-20ft-shipping-container-house')}, delivery, a simple pier or block foundation, an electrical hookup and the permit for an accessory structure.`,
          `**A one-bedroom home (one 40ft):** the unit from ${price('custom-40ft-shipping-container-house')}, a proper foundation, water, septic or sewer, an electrical service, insulation and finishes if the unit is not turnkey.`,
          `**A family home (several modules):** a modular villa from ${price('4-bedroom-2-story-luxury-modular-container-home-villa')}, an engineered foundation, crane time for stacking, full utilities and landscaping.`,
        ],
      },
      {
        heading: `Financing, insurance and resale`,
        paragraphs: [
          `Money questions come up at the end of most container home projects, and it is cheaper to ask them at the start. Lenders and insurers generally want a home that is permitted, built to code and set on a permanent foundation, so a home built without permits can be hard to finance or insure and harder to sell.`,
          `If you plan to borrow, speak to a lender before you buy the unit. Our [financing page](/financing/) explains the routes available, and a prefab home with documented specifications is usually the easiest place to start.`,
        ],
      },
      {
        heading: `How to keep the budget under control`,
        paragraphs: [`These steps protect the budget before you commit:`],
        bulletPoints: [
          `Get a delivered quote first, so transport is a known number.`,
          `Price the foundation, utilities and permits before you buy the unit.`,
          `Keep 10 to 15 percent of the budget as contingency for site surprises.`,
          `Choose a layout that uses the 8-foot module well instead of one that needs heavy structural cutting.`,
          `Ask about [financing options](/financing/) if you want to spread the cost.`,
        ],
      },
    ],
    featuredProducts: ['custom-20ft-shipping-container-house', 'fully-equipped-20ft-shipping-container-home', 'custom-40ft-shipping-container-house', '40ft-ready-made-villa-design-container-house'],
    leadModel: 'Container home or cabin',
    faqs: [
      {
        question: `How much does a shipping container home cost?`,
        answer: `The home itself ranges from ${price('custom-20ft-shipping-container-house')} for a basic 20ft house to ${price('luxury-3-bedroom-prefabricated-modular-container-home-villa')} for a 3-bedroom modular villa. The finished total adds foundation, delivery, utilities and permits.`,
      },
      {
        question: `How much are shipping container homes compared with a regular house?`,
        answer: `Small container homes can cost much less than a conventional house to start, from ${price('custom-20ft-shipping-container-house')} for the unit. Larger multi-module homes cost about what a regular new home does, because land, foundation, utilities and finishes make up most of the budget.`,
      },
      {
        question: `Are shipping container homes cheaper than regular homes?`,
        answer: `They can cost less to start, especially small single-container builds, but site work, utilities and permits cost the same as for any home. The savings come from a faster build and less framing, not from skipping those items.`,
      },
      {
        question: `Do container homes need a foundation?`,
        answer: `Yes. A container home needs a level, stable foundation such as piers, footings or a slab, and your local building department usually requires it.`,
      },
      {
        question: `Can I finance a container home?`,
        answer: `Financing depends on whether the home is on a permanent foundation and meets local code. See our [financing page](/financing/) for the options we can point you to.`,
      },
    ],
    relatedCategories: ['/shipping-container-homes-for-sale/', '/prefab-shipping-container-homes/', '/affordable-prefab-homes/'],
    relatedGuides: ['/guides/shipping-container-home-plans/', '/guides/pros-and-cons-of-shipping-container-homes/', '/guides/prefabricated-shipping-container-homes/', '/guides/luxury-container-homes/'],
  },
];
