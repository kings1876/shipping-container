import { GuidePageData } from '../../types/seo';
import { PUBLISHED, UPDATED, catFrom, img, price } from './helpers';

const PROCON = 'pros-and-cons-of-shipping-container-homes';
const USED = 'buying-a-used-shipping-container-checklist';
const ONETRIP = 'one-trip-vs-used-shipping-containers';
const DELIVERY = 'shipping-container-delivery-and-site-prep';

export const GUIDES_GROUP_3: GuidePageData[] = [
  // ------------------------------------------------------------------ 8. PROS AND CONS
  {
    slug: PROCON,
    path: `/guides/${PROCON}/`,
    category: 'container-homes',
    navLabel: 'Pros & Cons of Container Homes',
    h1: 'Pros and Cons of Shipping Container Homes (An Honest Look)',
    title: 'Pros and Cons of Shipping Container Homes: Honest Guide',
    metaDescription:
      'Pros and cons of shipping container homes: strength, speed and cost on one side, insulation, permits and financing on the other. Decide with facts.',
    primaryKeyword: 'pros and cons of shipping container homes',
    keywordMetrics: '140 / KD 0',
    supportingKeywords: ['container as a house', 'affordable shipping container homes'],
    publishedDate: PUBLISHED,
    updatedDate: UPDATED,
    summary: `Using a container as a house has real advantages and real trade-offs. This honest look at the pros and cons of shipping container homes covers strength, speed, cost, insulation, permits and financing, so you can decide before you spend anything.`,
    heroImage: img(PROCON, 'hero', 'Stacked red, blue and orange shipping containers in a yard at golden hour'),
    keyTakeaways: [
      `The big pros are strength, a fast build, modular expansion and a lower starting cost for small homes.`,
      `The big cons are insulation and condensation, a narrow interior, permits and financing, and rust care.`,
      `Container homes can be affordable, but site work, utilities and permits cost the same as for any home.`,
      `A prefab container home removes most of the structural and insulation risk.`,
    ],
    sections: [
      {
        heading: `Pros and cons of shipping container homes at a glance`,
        paragraphs: [
          `People are drawn to the idea of a container as a house because it promises a strong, fast and affordable home. The pros and cons of shipping container homes are real on both sides, and most of the cons are manageable if you plan for them. This table compares the main points.`,
        ],
        table: {
          caption: `Container homes: advantages and trade-offs`,
          headers: ['Topic', 'The advantage', 'The trade-off'],
          rows: [
            ['Strength', 'Built to stack and survive ocean voyages', 'Cutting openings removes strength unless reinforced'],
            ['Speed', 'The shell exists on day one, so builds are fast', 'Permits and site work still take time'],
            ['Cost', 'Small homes can start at a low price', 'Utilities, foundation and permits cost the same as any home'],
            ['Comfort', 'Well-insulated units are efficient to heat and cool', 'Bare steel gets hot, cold and condensation'],
            ['Layout', 'Modular boxes expand and stack easily', 'Inside width is only about 7\'8"'],
            ['Financing', 'Prefab and permitted homes can be financed', 'Some lenders treat container homes cautiously'],
          ],
        },
      },
      {
        heading: `The pros of using a container as a house`,
        paragraphs: [
          `**Strength and durability.** An ISO container is built to be stacked nine high on a ship and to survive storms at sea. Properly protected from rust, the steel shell lasts for decades.`,
          `**Speed.** The structure already exists, so a container home can be ready much sooner than a conventional build, especially if you buy a prefab unit with the interior finished.`,
          `**Modular and expandable.** Add a container later and the home grows, with no need to rebuild. Stacking and joining modules gives plenty of design freedom. See the [ideas guide](/guides/shipping-container-home-ideas/).`,
          `**Lower starting cost.** Affordable shipping container homes begin at small, finished units. Our catalog includes a [20ft container house](/products/custom-20ft-shipping-container-house/) from ${price('custom-20ft-shipping-container-house')} and a [20ft prefab home](/products/high-quality-20ft-prefab-shipping-container-house/) from ${price('high-quality-20ft-prefab-shipping-container-house')}.`,
          `**Reuse.** Using a surplus shipping container gives a steel structure a second life, which many owners value.`,
        ],
        image: img(PROCON, '1', `Interior of a building with steel stud framing and a ceiling under construction`, `Insulating and framing the inside is a key part of the build.`),
      },
      {
        heading: `The cons you should plan for`,
        paragraphs: [
          `**Insulation and condensation.** Steel conducts heat and cold, and bare walls sweat. A container home needs a proper insulation system, such as closed-cell spray foam, and planned ventilation. See the [build guide](/guides/how-to-build-a-shipping-container-home/).`,
          `**A narrow interior.** The inside is about 7'8" wide, so a single container feels like a hallway unless the plan is designed around it. Joining modules solves this, as the [plans guide](/guides/shipping-container-home-plans/) explains.`,
          `**Permits and zoning.** Some areas restrict container homes or need extra engineering. Check first, using the [permits guide](/guides/shipping-container-permits-by-state/).`,
          `**Financing.** Some lenders are cautious about container homes, so ask early. Prefab homes on permanent foundations are usually easier to finance, and our [financing page](/financing/) lists options.`,
          `**Rust and maintenance.** Scratches and cut edges must be sealed and the roof kept free of standing water. A good coating makes this routine.`,
          `**Hidden costs.** The price of the unit is not the price of the home. Budget for foundation, utilities and permits, as shown in the [cost guide](/guides/how-much-do-shipping-container-homes-cost/).`,
        ],
        quoteAfter: true,
      },
      {
        heading: `Are container homes really affordable?`,
        paragraphs: [
          `Affordable shipping container homes exist at the small end. A single finished unit can cost a fraction of a conventional house. At the larger end, a multi-bedroom container home costs about what a regular new build does, because most of the expense is land, foundation, utilities, labor and finishes, not the steel.`,
          `The honest answer is that container homes are cheapest when they are small, simple and bought as a finished or prefab unit. Compare current [affordable prefab homes](/affordable-prefab-homes/) starting at ${catFrom('/affordable-prefab-homes/')}.`,
        ],
        image: img(PROCON, '2', `Bright dining nook with a small round table and floor-to-ceiling glass doors`, `Large glass openings make a compact home feel bright.`),
      },
      {
        heading: `Container homes versus conventional homes`,
        paragraphs: [
          `Comparing a container home with a conventional one clarifies where the real differences lie. Five stand out:`,
        ],
        bulletPoints: [
          `**Structure:** a container carries load through its steel frame and corner posts, while a conventional house relies on timber or masonry framing.`,
          `**Layout freedom:** a conventional house can be any shape. A container home works best in multiples of the 8-foot module.`,
          `**Build speed:** a container shell arrives complete, so on-site work is shorter, but permits and utilities take the same time.`,
          `**Insulation:** a conventional wall is insulated by default. A container wall needs a deliberate system.`,
          `**Familiarity:** inspectors, lenders and insurers all know conventional homes best, so a container home may need more explaining.`,
        ],
      },
      {
        heading: `Three myths about container homes`,
        paragraphs: [
          `**"They are always cheap."** Small simple units can be, but a large custom build costs about what any new home does.`,
          `**"They are unsafe because of the paint and floor."** Used containers need an inspection, and some floors are treated, so buy a unit that is checked, or buy a prefab home built for living in. A one-trip box has seen the least use.`,
          `**"You cannot get a permit for one."** In most places you can, if the design meets the building code and the zoning allows a home. The [permits guide](/guides/shipping-container-permits-by-state/) explains how to find out for your address.`,
        ],
      },
      {
        heading: `Is a container home right for you?`,
        paragraphs: [`A container home is a good fit if most of these are true:`],
        bulletPoints: [
          `You want a small to medium home and like modern, compact design.`,
          `Your land allows it, and your building department has confirmed what it requires.`,
          `You prefer a faster build or want to start small and expand.`,
          `You are comfortable buying a prefab unit, or you have a builder who knows steel structures.`,
          `You have budgeted for foundation, utilities and a contingency.`,
        ],
      },
    ],
    featuredProducts: ['custom-20ft-shipping-container-home-with-water-tank', 'high-quality-20ft-prefab-shipping-container-house', '10ft-accommodation-container', '20ft-container-office'],
    leadModel: 'Container home or cabin',
    faqs: [
      {
        question: `Are shipping container homes a good idea?`,
        answer: `They are a good idea for buyers who want a compact, modern home built fast, and who plan for insulation, permits and site work. They are less suitable if your area bans them or you need a wide, traditional layout.`,
      },
      {
        question: `Are shipping container homes cheaper than traditional homes?`,
        answer: `Small, simple container homes can cost less to start. Larger ones cost about the same as regular homes, because land, foundation, utilities and finishes make up most of the budget.`,
      },
      {
        question: `Are container homes hot in summer and cold in winter?`,
        answer: `Bare steel is. With closed-cell spray foam or another proper insulation system, plus a mini-split heat pump, a container home can be comfortable all year.`,
      },
      {
        question: `How long do container homes last?`,
        answer: `With the steel protected from rust and the roof kept sound, a container home's structure can last for decades. Maintenance is mostly coating and water management.`,
      },
    ],
    relatedCategories: ['/shipping-container-homes-for-sale/', '/affordable-prefab-homes/', '/prefab-shipping-container-homes/'],
    relatedGuides: ['/guides/how-much-do-shipping-container-homes-cost/', '/guides/shipping-container-home-ideas/'],
  },

  // ------------------------------------------------------------------ 9. USED CHECKLIST
  {
    slug: USED,
    path: `/guides/${USED}/`,
    category: 'buying-delivery',
    navLabel: 'Used Container Checklist',
    h1: 'How to Buy a Used Shipping Container: Inspection Checklist',
    title: 'Buy a Used Shipping Container: 10-Point Checklist',
    metaDescription:
      'Buy a used shipping container with confidence: a 10-point inspection checklist, red flags, price checks and how to avoid costly mistakes.',
    primaryKeyword: 'buy a used shipping container',
    keywordMetrics: '6,600 / KD 14',
    supportingKeywords: ['how to buy a shipping container', 'used sea container'],
    publishedDate: PUBLISHED,
    updatedDate: UPDATED,
    summary: `If you plan to buy a used shipping container, ten minutes of inspection saves you from the problems that cost real money: leaks, rotten floors and doors that will not seal. This checklist shows exactly what to look at, what is cosmetic, and what should make you walk away.`,
    heroImage: img(USED, 'hero', 'Worn lock rods and latch on the door of a used steel shipping container'),
    keyTakeaways: [
      `Surface rust and dents are normal on a used container. Holes, rotten floors and door seals that will not close are not.`,
      `Do the dark-room light test: close the doors from inside and look for pinholes of daylight.`,
      `Inspect the actual container you are buying, or ask for dated photos of that unit's serial number.`,
      `Get a delivered price and never send a deposit to a seller you have not verified.`,
    ],
    sections: [
      {
        heading: `How to buy a shipping container: the short process`,
        paragraphs: [
          `Buying a shipping container is simple if you follow the order. Knowing how to buy a shipping container comes down to six steps:`,
        ],
        bulletPoints: [
          `**1. Choose the size and grade** that fits the job. See the [grades guide](/guides/shipping-container-grades-explained/).`,
          `**2. Set a budget that includes delivery**, not just the depot price.`,
          `**3. Ask for photos of the actual unit**, including the doors, the floor and the serial number.`,
          `**4. Inspect it** in person or have someone inspect it, using the checklist below.`,
          `**5. Confirm delivery access** for the truck at your site.`,
          `**6. Pay safely** to a seller you have verified, and keep the paperwork.`,
        ],
        image: img(USED, '1', `Orange container door with heavy steel locking bars and a lock box`, `Locking bars and door gear should operate smoothly on a good unit.`),
      },
      {
        heading: `The 10-point inspection checklist`,
        paragraphs: [
          `When you buy a used shipping container, go through these ten checks. Most take seconds, and together they tell you almost everything.`,
        ],
        bulletPoints: [
          `**1. Doors and seals.** Open and close both doors fully. They should swing freely, close tightly and the rubber gaskets should be intact, not cracked or missing.`,
          `**2. Locking bars and handles.** The rods should turn, and the handles should lock into their keepers.`,
          `**3. The floor.** Press and look for soft spots, rot, stains from leaks or holes. A wet or rotten floor is expensive to fix.`,
          `**4. The roof.** Look for dents that hold water. Ponding leads to rust-through. Ask to see the top if you can.`,
          `**5. The walls.** Dents are cosmetic. Cracks, holes and torn or patched steel are not.`,
          `**6. Rust.** Light surface rust is normal. Flaking scale, deep pitting and rust on the cross-members under the floor are warning signs.`,
          `**7. Corner castings.** The four corner blocks must be intact, with no cracks or deformation, since they carry the lift and stack loads.`,
          `**8. The CSC plate.** The safety approval plate on a door shows the container's certification and inspection dates. A missing or illegible plate is a red flag for any container you may move or ship later.`,
          `**9. The dark-room test.** Step inside, close the doors and look for any pinholes of light. Light means water can get in.`,
          `**10. Smell and moisture.** A musty smell, mold or damp patches point to a leak or a poor history.`,
        ],
        quoteAfter: true,
      },
      {
        heading: `Buying a used shipping container: cosmetic or serious?`,
        paragraphs: [
          `Whether a seller calls it a used sea container, a used cargo container or a used shipping container, it is the same steel box and the same checks apply. When you are buying a used shipping container, knowing what to ignore is as useful as knowing what to reject. Faded paint, small dents, surface rust and scratched markings are cosmetic and normal on a used unit, and they are the reason a used container costs less than a new one.`,
          `Holes, a damaged floor, door gear that does not close and seals that leak are serious, because they let water in and cannot be hidden. If a unit has any of these, choose another or negotiate a price that reflects the repair.`,
        ],
        image: img(USED, '2', `Blue and maroon container doors with data plates and rust marks`, `Data plates and surface wear: the plates matter, the rust usually does not.`),
      },
      {
        heading: `What to bring to an inspection`,
        paragraphs: [
          `A good inspection needs very little kit. Bring a flashlight, a tape measure, a small level, your phone for photos, and a friend if you can, since a second pair of eyes catches what you miss. Photograph the serial number, the CSC plate, both doors, the floor and any damage, and keep the pictures with your quote. If you cannot attend, ask the seller for the same set of photos, dated and showing the number on the container.`,
        ],
      },
      {
        heading: `Finding a seller close to your site`,
        paragraphs: [
          `Many buyers start by looking for a seller nearby, and it is a sensible habit, because the distance between the container and your site is a large part of the delivery price. A nearby depot means a shorter haul, but the closest listing is not always the cheapest once delivery is added.`,
          `Compare delivered prices from two or three sellers for your ZIP code. We deliver across the lower 48 states from our Houston yard, and our [location pages](/shipping-containers-for-sale/texas/) show how delivery works in each area. Use the [quote page](/get-a-quote/) to see a delivered price for your address.`,
        ],
      },
      {
        heading: `After you buy: protect your container`,
        paragraphs: [
          `A used container lasts for decades if you look after it. Keep it level on its pad, touch up any scratches or rust spots with a rust-inhibiting paint, and keep the roof free of standing water and debris. Leave a little ventilation if you store anything that is sensitive to moisture, and check the door gaskets once a year. Ten minutes of care each season costs almost nothing next to the price of a replacement.`,
        ],
      },
      {
        heading: `Red flags when you buy a used shipping container`,
        paragraphs: [`Walk away or slow down if you see any of these:`],
        bulletPoints: [
          `A price far below every other seller, with pressure to pay a deposit quickly.`,
          `No photos of the actual unit, or photos that show a different serial number.`,
          `A seller who will not say where the container is or let you inspect it.`,
          `A request to pay by wire or gift card before you have verified anything.`,
          `A refusal to put the grade, size and delivery terms in writing.`,
        ],
      },
      {
        heading: `What a fair price looks like`,
        paragraphs: [
          `Price depends on size, grade and location. In our catalog a [used 20ft container](/products/20ft-used-shipping-container/) starts at ${price('20ft-used-shipping-container')}, a [used 40ft](/products/40ft-used-shipping-container/) at ${price('40ft-used-shipping-container')} and a [cargo-worthy 20ft](/products/20ft-cargo-worthy-shipping-container/) at ${price('20ft-cargo-worthy-shipping-container')}. See the full [cost guide](/guides/shipping-container-cost/) for how those prices are built, and browse all [used shipping containers for sale](/used-shipping-containers-for-sale/).`,
          `Always compare delivered prices, since delivery can change which offer is actually cheapest.`,
        ],
      },
    ],
    featuredProducts: ['10ft-used-shipping-container', '20ft-used-shipping-container', '40ft-used-shipping-container', '20ft-cargo-worthy-shipping-container'],
    leadModel: '20ft shipping container',
    faqs: [
      {
        question: `What should I check when buying a used shipping container?`,
        answer: `Check the doors and seals, the floor, the roof, the walls, the corner castings and the CSC plate, then do the dark-room test for pinholes of light. Surface rust and dents are normal, but holes and a rotten floor are not.`,
      },
      {
        question: `Is a used shipping container safe to store things in?`,
        answer: `Yes, if it is wind and watertight. A sound used container keeps contents dry and secure. Do the light test to confirm it does not leak.`,
      },
      {
        question: `What does wind and watertight mean?`,
        answer: `It means the container keeps out wind and rain, but it is not certified for sea transport. See the [grades guide](/guides/shipping-container-grades-explained/) for the full grade ladder.`,
      },
      {
        question: `How do I avoid container scams?`,
        answer: `Verify the seller, get dated photos with the serial number of the actual unit, put terms in writing and never pay by wire or gift card before you have confirmed the container exists.`,
      },
    ],
    relatedCategories: ['/used-shipping-containers-for-sale/', '/20ft-shipping-containers-for-sale/', '/40ft-shipping-containers-for-sale/'],
    relatedGuides: ['/guides/shipping-container-grades-explained/', '/guides/shipping-container-cost/'],
  },

  // ------------------------------------------------------------------ 10. ONE TRIP VS USED
  {
    slug: ONETRIP,
    path: `/guides/${ONETRIP}/`,
    category: 'buying-delivery',
    navLabel: 'One-Trip vs Used',
    h1: 'One-Trip vs Used Shipping Containers: Which Is Worth It?',
    title: 'One Trip vs Used Shipping Containers: Which to Buy?',
    metaDescription:
      'One trip vs used shipping containers compared on price, condition and use. Learn when a used box is enough and when one-trip is worth paying for.',
    primaryKeyword: 'one trip vs used shipping containers',
    keywordMetrics: '320 / KD 4',
    supportingKeywords: ['one trip containers', 'new shipping containers'],
    publishedDate: PUBLISHED,
    updatedDate: UPDATED,
    summary: `One trip vs used shipping containers is the choice between a nearly new box and a working one. This guide explains what each grade really means, compares price and condition side by side, and shows which jobs justify paying more.`,
    heroImage: img(ONETRIP, 'hero', 'Shipping containers stacked beside a port crane under a blue sky'),
    keyTakeaways: [
      `A one-trip container has crossed the ocean once with cargo and is sold in near-new condition. "New" in the container trade means one-trip.`,
      `A used container is cheaper and perfectly good for storage, but shows dents, scratches and surface rust.`,
      `Pay for one-trip when appearance, paint or a conversion matters. Choose used for plain storage.`,
      `Cargo-worthy sits in the middle if you may need to move or ship the container later.`,
    ],
    sections: [
      {
        heading: `What one trip containers really are`,
        paragraphs: [
          `One trip containers are built, loaded in Asia, shipped to a US port once, and then sold. They have carried a single load, so the steel, paint and door seals are close to new. This is what the trade means by new shipping containers. Truly unused boxes are rare, because even factory-fresh units are shipped before they are sold.`,
          `A used container has made many trips over years, so it shows dents, scuffs, repainted patches and surface rust. It is still structurally sound when sold as wind and watertight or cargo-worthy, and it costs less.`,
        ],
        image: img(ONETRIP, '1', `Orange shipping container on a truck trailer parked on a mountain road`, `A used container can still be a solid, weather-tight box.`),
      },
      {
        heading: `One trip vs used shipping containers at a glance`,
        paragraphs: [
          `The table compares the two grades on the points that matter. Prices are current starting prices for a 20ft unit.`,
        ],
        table: {
          caption: `One-trip vs used: 20ft comparison`,
          headers: ['', 'One-trip (new)', 'Used (wind & watertight)'],
          rows: [
            ['Starting price (20ft)', price('20ft-one-trip-shipping-container'), price('20ft-used-shipping-container')],
            ['Appearance', 'Clean paint, few marks', 'Faded, dents and scratches'],
            ['Rust', 'Minimal', 'Surface rust is normal'],
            ['Door seals and floor', 'Near new', 'Serviceable, varies by unit'],
            ['Best for', 'Conversions, offices, premium storage', 'Everyday storage on your property'],
          ],
        },
      },
      {
        heading: `When used wins`,
        paragraphs: [
          `Choose a used container when the box will sit on your property holding tools, equipment, inventory or household goods. It keeps contents dry and secure for much less money, and nobody cares about a few dents. A used unit is also a sensible first purchase if you are still deciding how you will use the space.`,
          `Browse current [used shipping containers for sale](/used-shipping-containers-for-sale/), and use the [inspection checklist](/guides/buying-a-used-shipping-container-checklist/) to pick a good one.`,
        ],
        quoteAfter: true,
      },
      {
        heading: `When one-trip is worth every dollar`,
        paragraphs: [
          `Pay for one-trip when the container will be seen, painted, insulated or converted. Straight panels and clean paint save prep time, there is less rust to treat before coating, and the finished result looks better. That is why one-trip is the usual choice for offices, workshops, cabins and homes.`,
          `It also makes sense when you want the longest life from the steel with the least maintenance. See current [new one-trip containers](/new-shipping-containers-for-sale/), including the [20ft one-trip](/products/20ft-one-trip-shipping-container/) and the [40ft high cube one-trip](/products/40ft-high-cube-one-trip-shipping-container/).`,
        ],
        image: img(ONETRIP, '2', `Blue shipping container on a trailer in a container terminal at sunset`, `One-trip containers arrive nearly new.`),
      },
      {
        heading: `One trip vs used shipping containers: how long they last`,
        paragraphs: [
          `Both grades are made of the same corrugated weathering steel, so the lifespan of a well-kept container is long either way. A one-trip container starts its working life with almost no wear, and a used one has already spent some of it at sea. What decides how long either lasts on your property is what happens next: whether the coating is kept sound, whether water is kept off the roof and whether the box sits level and dry.`,
          `So the honest comparison is not "new lasts longer". A used container that is inspected, sealed and kept in good order can outlast a neglected one-trip box. The extra you pay for one-trip buys a better starting point and a nicer appearance, not a guarantee.`,
        ],
      },
      {
        heading: `The cost per year: the case for buying used`,
        paragraphs: [
          `If the container will sit on your land as storage, the price difference is hard to justify. A used 20ft at ${price('20ft-used-shipping-container')} and a one-trip 20ft at ${price('20ft-one-trip-shipping-container')} will both hold your tools and equipment dry for many years. The cheaper unit leaves money for a better pad, a lock box and delivery.`,
          `Spread over a decade of use, that gap is small. Spend it only where it earns something back, which is mainly conversions and visible placements.`,
        ],
      },
      {
        heading: `Closing the gap: paint, coating and upgrades`,
        paragraphs: [
          `A used container can look much better with a few upgrades. Wire-brush and treat any surface rust, apply a rust-inhibiting primer and a good exterior paint in the color you want, and fit a lock box for security. Many owners find a freshly painted used container is indistinguishable from one-trip at a glance, for a fraction of the difference in price.`,
          `If you plan to convert the container, the upgrades are bigger, and starting with one-trip saves labor. See the [home build guide](/guides/how-to-build-a-shipping-container-home/) for what conversion involves.`,
        ],
      },
      {
        heading: `The middle option: cargo-worthy`,
        paragraphs: [
          `If you might move the container or ship it later, a cargo-worthy unit is worth considering. It has passed a structural survey, so it keeps its certification value, and it costs less than one-trip. A [20ft cargo-worthy container](/products/20ft-cargo-worthy-shipping-container/) starts at ${price('20ft-cargo-worthy-shipping-container')}. The [grades guide](/guides/shipping-container-grades-explained/) explains where it sits between the other grades.`,
          `Not sure which fits? Tell us the use and the ZIP code, and we will recommend a grade and price it delivered.`,
        ],
      },
      {
        heading: `Inspect a one-trip container too`,
        paragraphs: [
          `Near-new does not mean flawless. Even a one-trip container can pick up dents from cranes, stacking and trucking, and the door seals and floor are worth a quick look. Ask for dated photos of the actual unit, check the serial number against the paperwork, and confirm that the safety plate on the door is intact. The same ten checks in the [inspection checklist](/guides/buying-a-used-shipping-container-checklist/) apply, and they take only a few minutes.`,
        ],
      },
      {
        heading: `A quick decision guide`,
        paragraphs: [`If you are still undecided, work down this list and stop at the first line that fits:`],
        bulletPoints: [
          `**It will be converted into an office, workshop, cabin or home:** buy one-trip.`,
          `**It will be seen from the street or needs to look clean:** buy one-trip, or a used box you plan to paint.`,
          `**It may be moved, lifted or shipped later:** buy cargo-worthy.`,
          `**It will sit on your land as storage:** buy used wind and watertight.`,
          `**You are on a tight budget:** buy used and put the savings into delivery and a good pad.`,
        ],
      },
    ],
    featuredProducts: ['10ft-one-trip-shipping-container', '20ft-one-trip-shipping-container', '40ft-one-trip-shipping-container', '40ft-high-cube-one-trip-shipping-container'],
    leadModel: '20ft shipping container',
    faqs: [
      {
        question: `What does one-trip mean for a shipping container?`,
        answer: `A one-trip container has carried cargo across the ocean once, so it is sold in near-new condition. It is the cleanest grade you can buy.`,
      },
      {
        question: `Are one-trip containers worth the extra cost?`,
        answer: `Yes for conversions, offices and anything that will be seen or painted. For plain storage a used container does the same job for less.`,
      },
      {
        question: `How much more does a one-trip container cost?`,
        answer: `For a 20ft, one-trip starts at ${price('20ft-one-trip-shipping-container')} against ${price('20ft-used-shipping-container')} for used. The gap changes with size and supply, so check the current [cost guide](/guides/shipping-container-cost/).`,
      },
      {
        question: `Is a used container safe for storage?`,
        answer: `Yes, if it is wind and watertight. Inspect the doors, floor and roof and do the light test described in the [buying checklist](/guides/buying-a-used-shipping-container-checklist/).`,
      },
    ],
    relatedCategories: ['/new-shipping-containers-for-sale/', '/used-shipping-containers-for-sale/', '/20ft-shipping-containers-for-sale/'],
    relatedGuides: ['/guides/shipping-container-grades-explained/', '/guides/shipping-container-cost/', '/guides/second-hand-shipping-containers-for-sale/', '/guides/sea-containers-for-sale/'],
  },

  // ------------------------------------------------------------------ 11. DELIVERY
  {
    slug: DELIVERY,
    path: `/guides/${DELIVERY}/`,
    category: 'buying-delivery',
    navLabel: 'Delivery & Site Prep',
    h1: 'Shipping Container Delivery and Site Prep Guide',
    title: 'Shipping Container Delivery and Site Prep: What You Need',
    metaDescription:
      'Shipping container delivery and site prep: truck clearance, a level pad, door direction and how to level a shipping container before drop-off.',
    primaryKeyword: 'shipping container delivery and site prep',
    keywordMetrics: '260 / KD 6',
    supportingKeywords: ['shipping container delivery', 'how to level a shipping container'],
    publishedDate: PUBLISHED,
    updatedDate: UPDATED,
    summary: `Shipping container delivery and site prep go smoothly when the site is ready. This guide covers how the truck delivers, how much clearance it needs, how to prepare and level a pad, and which door direction to choose, so the driver can place your container on the first visit.`,
    heroImage: img(DELIVERY, 'hero', 'Yellow semi truck carrying a red shipping container on a tree-lined road'),
    keyTakeaways: [
      `Most containers arrive on a tilt-bed truck that slides the box off. A tight site may need a crane instead.`,
      `Plan about 60 ft of straight approach for a 20ft container and about 100 ft for a 40ft.`,
      `Prepare a level pad of gravel, concrete blocks or concrete, and keep about 14 ft of clear space overhead.`,
      `Decide the door direction before the truck arrives. The container cannot be turned once it is down.`,
    ],
    sections: [
      {
        heading: `Shipping container delivery and site prep: how delivery works`,
        paragraphs: [
          `Good shipping container delivery and site prep means the truck can reach the pad, tilt and leave on the first visit. Shipping container delivery is usually done by a tilt-bed (or roll-off) truck. The bed tilts, the container slides off the back onto the ground, and the driver pulls forward. It takes only minutes once the truck is in position, but the truck needs room to do it.`,
          `Where a straight approach is not possible, for example on a tight or sloped lot, the container can be lifted into place by crane. That costs more, so say at the quote stage which kind of site you have. See what delivery adds to the price in the [cost guide](/guides/shipping-container-cost/).`,
        ],
      },
      {
        heading: `Truck clearance: what the driver needs`,
        paragraphs: [
          `A delivery truck with a container is long, tall and heavy, so check the whole route and the pad, not just the pad. As a guide, plan about 60 ft of straight approach to place a 20ft container and about 100 ft for a 40ft. Keep about 14 ft clear overhead, and look for power lines, low branches and gate frames.`,
          `The route must be wide enough for a full-size truck and firm enough to carry it, including after rain. Your quote will confirm the details for your address. Before anyone digs for a pad or footing, call 811 so underground utilities are marked. If you are still choosing a unit, browse [storage containers for sale](/storage-containers-for-sale/) or a [used 20ft container](/products/20ft-used-shipping-container/) and match its length to the approach you have.`,
        ],
        image: img(DELIVERY, '1', `Diagram showing the straight approach, level pad and overhead clearance needed for container delivery`, `What the truck needs: a straight run, a level pad and clear overhead space.`),
        quoteAfter: true,
      },
      {
        heading: `Shipping container site prep: build a level pad`,
        paragraphs: [
          `Good site prep means a firm, level, well-drained pad. For storage there are three common options:`,
        ],
        bulletPoints: [
          `**Compacted gravel:** the simplest pad. Spread and compact crushed stone over a leveled area, extending a little beyond the container footprint.`,
          `**Concrete blocks or piers:** solid blocks at the four corners (and along the sides on a 40ft) keep the steel off the ground and allow air flow.`,
          `**A concrete pad or slab:** the most permanent option, and the one to choose for an office, workshop or home.`,
        ],
        image: img(DELIVERY, '2', `Yellow wheel loader and excavator working on a leveled dirt site`, `Clear, grade and compact the pad before delivery day.`),
      },
      {
        heading: `How to level a shipping container`,
        paragraphs: [
          `Knowing how to level a shipping container matters, because an out-of-level box binds its doors and lets water pool on the roof. Level the pad first, then check the container after it is down:`,
        ],
        bulletPoints: [
          `Set a long level lengthwise and across the floor or roof.`,
          `Raise low corners with steel shims, packers or concrete pads. Avoid wood alone, which rots.`,
          `Keep all four corners supported, and add supports along the sides of a 40ft.`,
          `Check the doors open and close freely once the box is level.`,
          `A slight slope toward the door end helps rain run off, but it should be small.`,
        ],
      },
      {
        heading: `Choose the door direction before delivery`,
        paragraphs: [
          `The truck sets the container down the way it arrives, so the doors face the direction the truck is pointing. Decide where you want the doors, the unloading side and the clearance in front of them, and tell the dispatcher in advance. Once the container is on the ground it cannot be turned without a crane.`,
          `Leave enough space in front of the doors to swing them fully open, and enough for a forklift or hand truck if you will use one. For more on sizes and door openings, see the [size guide](/guides/shipping-container-sizes/).`,
        ],
      },
      {
        heading: `Common delivery problems and how to avoid them`,
        paragraphs: [
          `Most failed deliveries trace back to the same few site problems, and all of them are cheap to fix beforehand:`,
        ],
        bulletPoints: [
          `**A soft or muddy route.** A loaded truck is very heavy. Wait for dry weather or add gravel to the approach, and ask the dispatcher whether the ground will carry it.`,
          `**Overhead obstacles.** Power lines, low branches and gate frames are checked from the truck, not the ground, so measure early.`,
          `**A pad that is not ready.** Placing a container on bare, uneven ground leads to a second visit or a poorly seated box.`,
          `**No clear route in.** A parked vehicle, a locked gate or a narrow turn can stop the truck outright.`,
          `**The wrong size for the site.** A 40ft needs a far longer approach than a 20ft. Compare a [20ft storage container](/products/20ft-storage-container/) and a [40ft storage container](/products/40ft-storage-container/) against your access before you order.`,
        ],
      },
      {
        heading: `Delivery for a container home or building`,
        paragraphs: [
          `Delivery for a conversion project works differently from storage delivery, because the foundation has to be ready first and the container is placed exactly. A crane is common, since it sets the box onto piers or footings with precision, and the crane needs its own space and a firm surface to stand on.`,
          `Time the delivery for after the foundation has cured and been inspected, and have the crew confirm the exact position and the door and window sides before the lift. Read the [foundation guide](/guides/shipping-container-home-foundations/) and the [build steps](/guides/how-to-build-a-shipping-container-home/) so delivery lands at the right point in the schedule.`,
        ],
      },
      {
        heading: `Delivery day checklist`,
        paragraphs: [`A few simple steps make delivery day quick:`],
        bulletPoints: [
          `Mark the exact position and the door direction on the ground.`,
          `Clear vehicles, equipment and anything else from the route and the pad.`,
          `Be reachable by phone. The driver usually calls before arriving.`,
          `Have someone on site to confirm the placement before the driver leaves.`,
        ],
      },
    ],
    featuredProducts: ['20ft-used-shipping-container', '40ft-used-shipping-container', '20ft-storage-container', '40ft-storage-container'],
    leadModel: '20ft shipping container',
    faqs: [
      {
        question: `How is a shipping container delivered?`,
        answer: `Most are delivered on a tilt-bed truck that slides the container off onto a prepared pad. A crane is used when the site does not allow a straight approach.`,
      },
      {
        question: `How much space does the truck need to deliver a container?`,
        answer: `Plan about 60 ft of straight approach for a 20ft container and about 100 ft for a 40ft, with about 14 ft of clear space overhead.`,
      },
      {
        question: `What should a shipping container sit on?`,
        answer: `A firm, level, well-drained base such as compacted gravel, concrete blocks or a concrete pad. Keep the steel off bare soil.`,
      },
      {
        question: `Can I get a delivery price before I buy?`,
        answer: `Yes. Use the form on this page or our [quote page](/get-a-quote/) and we will price the container delivered to your ZIP code.`,
      },
    ],
    relatedCategories: ['/shipping-containers-for-sale/', '/storage-containers-for-sale/', '/20ft-shipping-containers-for-sale/'],
    relatedGuides: ['/guides/shipping-container-cost/', '/guides/shipping-container-home-foundations/'],
  },
];
