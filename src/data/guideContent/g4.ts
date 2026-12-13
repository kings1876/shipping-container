import { GuidePageData } from '../../types/seo';
import { PUBLISHED, UPDATED, img, price } from './helpers';

const PERMITS = 'shipping-container-permits-by-state';
const GRADES = 'shipping-container-grades-explained';

export const GUIDES_GROUP_4: GuidePageData[] = [
  // ------------------------------------------------------------------ 12. PERMITS
  {
    slug: PERMITS,
    path: `/guides/${PERMITS}/`,
    category: 'buying-delivery',
    navLabel: 'Permits & Zoning by State',
    h1: 'Shipping Container Permits by State: What You Need to Know',
    title: 'Shipping Container Permits by State: Zoning & Codes',
    metaDescription:
      'Shipping container permits by state explained: how zoning and building codes work, what storage, offices and homes need, and how to check locally.',
    primaryKeyword: 'shipping container permits by state',
    keywordMetrics: '480 / KD 14',
    supportingKeywords: ['permit for shipping container home', 'shipping container permit'],
    publishedDate: PUBLISHED,
    updatedDate: UPDATED,
    summary: `There is no single national rule, so shipping container permits by state really means permits by city and county. This guide explains how zoning and building codes work, what storage, offices and homes usually need, and how to get a clear answer from your own building department before you buy.`,
    heroImage: img(PERMITS, 'hero', 'Two inspectors in hard hats and safety vests checking a concrete block wall'),
    keyTakeaways: [
      `States set building codes, but cities and counties decide zoning and issue permits. Your local building department has the final answer.`,
      `A storage container often needs only zoning compliance. An office, workshop or home needs a building permit and inspections.`,
      `A permit for a shipping container home usually needs drawings, a foundation plan and often an engineer's stamp.`,
      `Ask in writing and ask before you buy. This guide is general information, not legal advice.`,
    ],
    sections: [
      {
        heading: `Shipping container permits by state: how the rules really work`,
        paragraphs: [
          `Searching for shipping container permits by state suggests a table of state rules, but the real picture has layers. Most states adopt a model building code, which sets how a structure must be built. Zoning, the rules on what you may place where, is set by your city or county. Permits and inspections are issued locally. So the answer for your address comes from your local building department, not from the state.`,
          `On top of that, a homeowners association, deed restrictions or a historic district can add rules of their own. Always check all three: the building department, the zoning office and any HOA.`,
        ],
        image: img(PERMITS, '1', `Two people reviewing a building plan together at a table`, `Bring a simple site sketch and the container size to your first conversation.`),
      },
      {
        heading: `Do you need a shipping container permit?`,
        paragraphs: [
          `Whether you need a shipping container permit depends mostly on how you will use the container and whether it is temporary or permanent. This table shows what is usually involved. Local rules differ, so treat it as a starting point.`,
        ],
        table: {
          caption: `What each use of a container usually needs`,
          headers: ['Use', 'Usually involves', 'Typical extras'],
          rows: [
            ['Storage container on your land', 'Zoning rules for accessory structures, setbacks and size limits', 'HOA approval, screening or placement limits'],
            ['Office, workshop or garage', 'A building permit, since it is a structure people use', 'Electrical permit and inspection'],
            ['Home or cabin', 'Full building permit, plan review and inspections', 'Engineered foundation, septic or sewer, water and energy compliance'],
            ['Temporary jobsite storage', 'Often a simpler temporary approval or none', 'Utility and access rules'],
          ],
        },
        quoteAfter: true,
      },
      {
        heading: `Permit for a shipping container home: what to expect`,
        paragraphs: [
          `A permit for shipping container home projects is the same process as for any new house, with extra attention to the steel structure. For most buyers it is the longest part of the schedule, so start it early. In outline:`,
        ],
        bulletPoints: [
          `**Zoning check:** confirm the land allows a dwelling and a container-based one.`,
          `**Plan submission:** drawings including site plan, foundation, floor plans and structural details. See the [plans guide](/guides/shipping-container-home-plans/).`,
          `**Structural review:** the department checks how openings are reinforced and how modules connect, and often wants an engineer's stamp.`,
          `**Utilities:** septic or sewer, water supply and electrical service approvals.`,
          `**Inspections:** foundation, framing and insulation, electrical and plumbing, then final.`,
        ],
        image: img(PERMITS, '2', `Person drawing and annotating a building plan with a ruler`, `Drawings and engineering are the core of any home permit.`),
      },
      {
        heading: `State examples: why the answer changes`,
        paragraphs: [
          `These examples show why local checking is essential. They are general, and each location differs:`,
        ],
        bulletPoints: [
          `**California:** statewide building and energy standards apply to new homes, and permits come from the city or county, with extra review in some coastal and fire zones.`,
          `**Texas:** there is no statewide zoning, so rules come from cities and counties. Rural unincorporated areas often have fewer restrictions, but septic and water approvals still apply.`,
          `**Florida:** a statewide code with strict wind requirements, and the highest-wind areas need engineered, tested designs.`,
          `**Cold and snowy states:** expect snow-load and frost-depth requirements to shape the foundation and roof.`,
        ],
      },
      {
        heading: `Documents to bring to the permit office`,
        paragraphs: [
          `A well-prepared first visit saves weeks. Bring the following, even if the application is only a preliminary one:`,
        ],
        bulletPoints: [
          `A simple site sketch showing the parcel, where the container will go and the distance to each boundary.`,
          `The container size, its intended use and photos or a spec sheet. A product page such as our [20ft storage container](/products/20ft-storage-container/) works well for this.`,
          `Your property address and parcel number.`,
          `For an office or workshop, a basic floor plan and the planned electrical load.`,
          `For a home, the full drawing set and any engineering, as outlined in the [plans guide](/guides/shipping-container-home-plans/).`,
        ],
      },
      {
        heading: `How to get a clear answer in a day`,
        paragraphs: [
          `The fastest route is a phone call or visit to your local building department. Ask these questions and write down the answers, or ask for them by email:`,
        ],
        bulletPoints: [
          `Is a shipping container allowed on my parcel, and for which uses?`,
          `Does a storage container need a permit, and are there size or setback limits?`,
          `For a home, what drawings, engineering and inspections are required?`,
          `Are there foundation requirements, such as frost depth or anchoring?`,
          `Does my HOA or a deed restriction add anything?`,
        ],
      },
      {
        heading: `Temporary containers and rules that change`,
        paragraphs: [
          `Some places treat a container on a construction site or at an event differently from one that stays for years, often with a simpler or shorter approval. A container that is set on a foundation and used for years is usually treated as a permanent structure. If your use is temporary, ask whether a temporary approval applies, and how long it lasts.`,
          `Rules also change. A decision that was true last year may not be true now, so confirm the current position in writing and keep the email or the permit number. If a neighbor, a lender or an inspector asks later, that record settles the question. This guide is general information and not legal advice.`,
        ],
      },
      {
        heading: `Buy once the rules are clear`,
        paragraphs: [
          `Check the rules first, then choose the container. A container you cannot place is the costliest mistake, and permits can take longer than the build. Once you know what is allowed, read [delivery and site prep](/guides/shipping-container-delivery-and-site-prep/) and the [foundation guide](/guides/shipping-container-home-foundations/).`,
          `If you want an office or workshop, see our finished [container offices](/shipping-container-offices/) and [workshops](/shipping-container-workshops/), which are built to be permitted as structures.`,
        ],
      },
    ],
    featuredProducts: ['20ft-storage-container', '20ft-container-office', '20ft-roll-up-door-workshop', 'custom-20ft-shipping-container-house'],
    leadModel: 'Not sure yet, need advice',
    faqs: [
      {
        question: `Do I need a permit for a shipping container on my property?`,
        answer: `It depends on your city or county and how you use the container. Plain storage often only needs to meet zoning rules, while offices, workshops and homes need a building permit. Call your local building department to confirm.`,
      },
      {
        question: `Are shipping container homes legal?`,
        answer: `In most places a container home is legal if it meets the local building code and zoning, including a proper foundation, engineering and utilities. A few areas restrict them, so check before you buy.`,
      },
      {
        question: `Who issues permits for container homes?`,
        answer: `The city or county building department issues the permit. The state sets the building code, but the local office reviews and inspects your project.`,
      },
      {
        question: `Does an HOA affect where I can put a container?`,
        answer: `Yes. HOAs and deed restrictions can ban or limit containers even where the city allows them, so check your covenants as well.`,
      },
    ],
    relatedCategories: ['/shipping-container-homes-for-sale/', '/shipping-container-offices/', '/storage-containers-for-sale/'],
    relatedGuides: ['/guides/how-to-build-a-shipping-container-home/', '/guides/shipping-container-delivery-and-site-prep/'],
  },

  // ------------------------------------------------------------------ 13. GRADES
  {
    slug: GRADES,
    path: `/guides/${GRADES}/`,
    category: 'buying-delivery',
    navLabel: 'Container Grades Explained',
    h1: 'Shipping Container Grades Explained: One-Trip, CW, WWT and As-Is',
    title: 'Shipping Container Grades Explained: One-Trip, CW, WWT',
    metaDescription:
      'Shipping container grades explained: one-trip, cargo-worthy, wind and watertight and as-is, plus what a CSC plate and ISO mean when you buy.',
    primaryKeyword: 'shipping container grades explained',
    keywordMetrics: '390 / KD 8',
    supportingKeywords: ['csc plate', 'iso container'],
    publishedDate: PUBLISHED,
    updatedDate: UPDATED,
    summary: `Shipping container grades explained in plain language: one-trip, cargo-worthy (CW), wind and watertight (WWT) and as-is. Learn what each grade means, what the CSC plate and the ISO standard do and do not tell you, and which grade fits your job.`,
    heroImage: img(GRADES, 'hero', 'Container doors in red, blue, orange and green showing the data plates and capacity markings'),
    keyTakeaways: [
      `Grade describes condition, not size. The four common grades are one-trip, cargo-worthy, wind and watertight, and as-is.`,
      `Wind and watertight is the best value for storage on your land. Cargo-worthy suits boxes that may ship or move. One-trip suits conversions.`,
      `The CSC plate on the door shows a container's safety certification. An ISO container is standardized in size, not in condition.`,
      `The grade affects price, so buy the lowest grade that does your job.`,
    ],
    sections: [
      {
        heading: `Shipping container grades explained: the four you will see`,
        paragraphs: [
          `Shipping container grades explained simply: a grade is a short label for the condition of a container. Four labels cover almost everything on the US market, from the cleanest to the roughest. The diagram shows the ladder, and the sections below explain each step.`,
        ],
        image: img(GRADES, '1', `Diagram of the four container grades from one-trip to as-is with typical uses for each`, `The grade ladder: one-trip, cargo-worthy, wind and watertight, as-is.`),
      },
      {
        heading: `One-trip containers`,
        paragraphs: [
          `A one-trip container has carried cargo across the ocean once, so it is sold in near-new condition with clean paint, straight panels and tight door seals. It is the top grade and costs the most: a [20ft one-trip](/products/20ft-one-trip-shipping-container/) starts at ${price('20ft-one-trip-shipping-container')}. It is the usual choice for conversions, offices and anything that will be painted or seen.`,
          `The full comparison with used boxes is in the [one-trip vs used guide](/guides/one-trip-vs-used-shipping-containers/).`,
        ],
      },
      {
        heading: `Cargo-worthy (CW) containers`,
        paragraphs: [
          `Cargo-worthy means the container has passed a structural survey and may be used for sea or rail transport. It will have dents and wear, but the frame, floor and doors have been checked. A [20ft cargo-worthy](/products/20ft-cargo-worthy-shipping-container/) starts at ${price('20ft-cargo-worthy-shipping-container')}.`,
          `Choose it when the container might move again, for example on a long-distance relocation, or when you want a certified structure and a lower price than one-trip.`,
        ],
        quoteAfter: true,
      },
      {
        heading: `What is a CSC plate?`,
        paragraphs: [
          `A CSC plate is the metal safety approval plate fixed to a container door. CSC stands for the International Convention for Safe Containers, which sets structural safety standards for containers used in international transport. The plate lists details such as the maximum gross weight, the stacking and racking limits, the date of manufacture and the approval and examination information.`,
          `For a container you will only use for storage on your property, the plate matters less. For one you may ship, lift or resell, a legible plate with current examination information is important. A missing or unreadable plate is a red flag, as the [inspection checklist](/guides/buying-a-used-shipping-container-checklist/) explains.`,
        ],
        image: img(GRADES, '2', `Container hanging from a ship-to-shore crane spreader at a port`, `Containers that are lifted and shipped must carry valid certification.`),
      },
      {
        heading: `Wind and watertight (WWT) containers`,
        paragraphs: [
          `Wind and watertight means the container keeps out wind and rain, but it has not been certified for sea transport. Dents, scratches and surface rust are normal. It is the best value grade for storage on your own land, and a [20ft used container](/products/20ft-used-shipping-container/) in this grade starts at ${price('20ft-used-shipping-container')}.`,
          `Always confirm the claim with a light test and a look at the floor, as in the checklist. See current [used shipping containers for sale](/used-shipping-containers-for-sale/).`,
        ],
      },
      {
        heading: `As-is containers`,
        paragraphs: [
          `As-is containers are sold without a condition guarantee. They may be sound or they may leak, so inspect one carefully before you buy. They suit scrap, parts, heavy modification or very low-budget uses where the seller's condition does not matter.`,
        ],
      },
      {
        heading: `What does ISO container mean?`,
        paragraphs: [
          `An ISO container is one built to the International Organization for Standardization rules for dimensions and corner castings, so it fits any ship, crane, truck or rail car. It tells you the size and the fittings, not the condition. A brand-new ISO container and a thirty-year-old one are both ISO containers, which is why grade, not the ISO label, tells you what you are buying.`,
          `For the exact dimensions of the standard sizes, see the [container size guide](/guides/shipping-container-sizes/).`,
        ],
      },
      {
        heading: `How to check a container's grade before you pay`,
        paragraphs: [
          `A grade is only a label until you have checked it. Verify it in four steps before any money moves:`,
        ],
        bulletPoints: [
          `**Get the grade in writing,** with the size and the serial number, on the quote or invoice.`,
          `**Ask for dated photos** of the doors, the floor, the roof and the CSC plate on that unit.`,
          `**For cargo-worthy, ask for the survey or inspection record** and check the dates against the plate.`,
          `**For wind and watertight, do the light test** inside the container with the doors closed.`,
        ],
      },
      {
        heading: `Why grade labels differ between sellers`,
        paragraphs: [
          `There is no single legal definition of wind and watertight or of one-trip, so two sellers can use the same word for slightly different standards. That is why a written description and photos matter more than the label alone. If a price looks too low for the grade, look harder at the unit, not harder for a bargain.`,
        ],
      },
      {
        heading: `How much does each grade cost?`,
        paragraphs: [
          `Grade is the biggest single driver of price for a container of a given size. These are current starting prices for the grades we sell. See the [price guide](/guides/shipping-container-cost/) for how the full price is built.`,
        ],
        table: {
          caption: `Starting prices by grade`,
          headers: ['Size', 'Wind & watertight', 'Cargo-worthy', 'One-trip'],
          rows: [
            ['20ft', price('20ft-used-shipping-container'), price('20ft-cargo-worthy-shipping-container'), price('20ft-one-trip-shipping-container')],
            ['40ft', price('40ft-used-shipping-container'), price('40ft-cargo-worthy-shipping-container'), price('40ft-one-trip-shipping-container')],
          ],
        },
      },
      {
        heading: `Grading terms you will hear when buying`,
        paragraphs: [
          `Sellers use a mix of words, and they are not always used consistently, so ask for the definition in writing. The most common are:`,
        ],
        bulletPoints: [
          `**One-trip or "new":** carried one load. Sometimes sold with its first-voyage paperwork.`,
          `**CW or cargo-worthy:** has passed a structural survey for transport.`,
          `**WWT or wind and watertight:** keeps out the weather, with no certification for sea transport.`,
          `**As-is:** no condition guarantee at all.`,
          `**Dry van or general purpose:** the standard closed container, as opposed to open-top, refrigerated or flat-rack types.`,
          `**Tare weight and payload:** the empty weight and the maximum cargo weight, both shown on the door plate.`,
        ],
      },
      {
        heading: `Which grade should you buy?`,
        paragraphs: [`Match the grade to the job and you avoid overpaying:`],
        bulletPoints: [
          `**Storage on your own land:** wind and watertight.`,
          `**A container that may be shipped, lifted or relocated:** cargo-worthy.`,
          `**An office, workshop, cabin or home:** one-trip.`,
          `**Parts, scrap or heavy modification:** as-is, inspected first.`,
        ],
      },
    ],
    featuredProducts: ['20ft-cargo-worthy-shipping-container', '20ft-used-shipping-container', '20ft-one-trip-shipping-container', '40ft-cargo-worthy-shipping-container'],
    leadModel: '20ft shipping container',
    faqs: [
      {
        question: `What is the difference between WWT and cargo-worthy?`,
        answer: `Wind and watertight (WWT) means it keeps out wind and rain, while cargo-worthy (CW) means it has also passed a structural survey for sea or rail transport. CW costs more.`,
      },
      {
        question: `What grade of container is best for storage?`,
        answer: `Wind and watertight is the best value for storage on your own property. It keeps contents dry for less than higher grades.`,
      },
      {
        question: `What does a CSC plate show?`,
        answer: `The CSC plate on the door shows the container's safety approval, including its maximum gross weight, stacking and racking limits, and manufacture and examination information.`,
      },
      {
        question: `Does ISO container mean the container is new?`,
        answer: `No. ISO describes the size and fittings of the container, not its condition. Use the grade to judge condition.`,
      },
    ],
    relatedCategories: ['/used-shipping-containers-for-sale/', '/new-shipping-containers-for-sale/', '/shipping-containers-for-sale/'],
    relatedGuides: ['/guides/one-trip-vs-used-shipping-containers/', '/guides/buying-a-used-shipping-container-checklist/', '/guides/20-foot-shipping-container-for-sale/', '/guides/second-hand-shipping-containers-for-sale/'],
  },
];
