import { GuidePageData } from '../../types/seo';
import { PUBLISHED, UPDATED, catFrom, img, price } from './helpers';

const PLANS = 'shipping-container-home-plans';
const BUILD = 'how-to-build-a-shipping-container-home';
const FOUND = 'shipping-container-home-foundations';
const IDEAS = 'shipping-container-home-ideas';

export const GUIDES_GROUP_2: GuidePageData[] = [
  // ------------------------------------------------------------------ 4. PLANS
  {
    slug: PLANS,
    path: `/guides/${PLANS}/`,
    category: 'container-homes',
    navLabel: 'Container Home Plans',
    h1: 'Building Plans for Shipping Container Homes: Layouts That Work',
    title: 'Building Plans for Shipping Container Homes: House Plans',
    metaDescription:
      'Shipping container house plans and building plans: 8-foot grid rules, 1 to 4 bedroom layouts, blueprint basics and what to ask before you buy.',
    primaryKeyword: 'building plans for shipping container homes',
    keywordMetrics: '3,600 / KD 0',
    supportingKeywords: ['shipping container home blueprints', '4 bedroom shipping container home plans'],
    publishedDate: PUBLISHED,
    updatedDate: UPDATED,
    summary: `Good building plans for shipping container homes start with the container itself: a steel box that is 8 feet wide and 20 or 40 feet long. This guide explains the 8-foot grid, shows layouts from a studio to a 4 bedroom home, and lists what a complete set of blueprints must include.`,
    heroImage: img(PLANS, 'hero', 'House floor plan drawings on a desk with pencils, a ruler and drafting tools'),
    keyTakeaways: [
      `Plan around the container, not the other way round. The usable inside width is only about 7'8", so layouts run lengthwise.`,
      `One 40ft container gives 320 square feet outside. Two side by side give 640, and stacking adds a second level.`,
      `Every opening you cut weakens the wall, so blueprints must show steel reinforcement around each one.`,
      `Ask for a stamped structural drawing if your building department requires one.`,
    ],
    sections: [
      {
        heading: `Building plans for shipping container homes start with the 8-foot grid`,
        paragraphs: [
          `Standard houses are designed on a flexible grid, but building plans for shipping container homes work on a fixed one. Every container is 8 feet wide and 20 or 40 feet long, with an inside width of only about 7'8". That is narrow, so a single container works best as a long, linear plan: bath at one end, then kitchen, living and sleeping areas in a row.`,
          `Designers solve the narrow width in two ways. They place containers side by side and cut a wide opening between them, or they keep the single-container plan and use clever built-ins. The first gives a more conventional room width, and the second keeps cost and structural work to a minimum. Whether you call them shipping container house plans, container home plans or floor plans, the same grid rules apply.`,
        ],
        image: img(PLANS, '1', `Sample 40ft container studio plan showing bath, kitchen, living and sleeping zones and ways to combine modules`, `A 40ft container as a studio, and how modules combine.`),
      },
      {
        heading: `Single-container layouts: studio and one-bedroom plans`,
        paragraphs: [
          `A single 40ft container gives about 300 square feet of usable floor, enough for a studio or a compact one-bedroom home. A typical layout runs bath, kitchen, living and sleeping areas end to end, with windows on the long wall and a glazed door at one end. A 20ft container is a good guest house, office or tiny home, and costs less to deliver.`,
          `If you want to see how real single-module homes are built, look at our [40ft prefab container home](/products/40ft-luxury-good-quality-prefab-modern-container-home/) and the [20ft pre-assembled home](/products/20ft-pre-assembled-container-home/).`,
        ],
      },
      {
        heading: `Two and three bedroom plans: combining modules`,
        paragraphs: [
          `Two 40ft containers side by side give 640 square feet outside, with a wide shared living space where the shared wall is opened up. Add a third module for bedrooms and you have the usual layout for a 3-bedroom home: a central living and kitchen module with a bedroom module on each side or a two-bedroom wing.`,
          `Stacking containers adds floor area without enlarging the footprint, but it needs engineered connections and a stronger foundation. Browse the finished [3-bedroom container homes](/3-bedroom-shipping-container-homes-for-sale/) to see how multi-module plans are laid out.`,
        ],
        quoteAfter: true,
      },
      {
        heading: `4 bedroom shipping container home plans`,
        paragraphs: [
          `4 bedroom shipping container home plans usually use four 40ft modules, about 1,280 square feet outside, arranged as two levels of two modules or as an L or U shape around a courtyard. Each bedroom is one module, or two bedrooms share a module, and a central module holds the kitchen, living area and stairs.`,
          `Because these homes are large, they are almost always engineered and delivered as prefab modules. Our [4-bedroom 2-story modular home](/products/4-bedroom-2-story-luxury-modular-container-home-villa/) shows this layout in a finished unit, and the [3 bedroom villa](/products/luxury-3-bedroom-prefabricated-modular-container-home-villa/) is a smaller version of the same idea.`,
        ],
      },
      {
        heading: `Container home plans compared: size, floor area and bedrooms`,
        paragraphs: [
          `Use this table to match a plan to your space and budget. Floor areas are outside dimensions (each container is 8ft wide), and the example homes are real models you can price today.`,
        ],
        table: {
          caption: `Container home layouts compared`,
          headers: ['Layout', 'Outside floor area', 'Typical use', 'Example home'],
          rows: [
            ['One 20ft container', '160 sq ft', 'Tiny home, office or guest house', '[20ft pre-assembled home](/products/20ft-pre-assembled-container-home/)'],
            ['One 40ft container', '320 sq ft', 'Studio or compact one-bedroom', '[40ft prefab modern home](/products/40ft-luxury-good-quality-prefab-modern-container-home/)'],
            ['Two 40ft containers', '640 sq ft', 'Two-bedroom with a wide living space', '[2-bedroom refurbished home](/products/2-bedroom-refurbished-shipping-container-home/)'],
            ['Three 40ft modules', '960 sq ft', '3-bedroom family home', '[3 bedroom villa](/products/luxury-3-bedroom-prefabricated-modular-container-home-villa/)'],
            ['Four 40ft modules', '1,280 sq ft', '4-bedroom, often two levels', '[4-bedroom 2-story home](/products/4-bedroom-2-story-luxury-modular-container-home-villa/)'],
          ],
        },
        quoteAfter: true,
      },
      {
        heading: `Shipping container home blueprints: what a complete set includes`,
        paragraphs: [
          `Shipping container home blueprints are the drawings your building department reviews and your builder follows. A complete set normally includes:`,
        ],
        bulletPoints: [
          `**Site plan:** where the home sits on the lot, setbacks, driveway, utilities and drainage.`,
          `**Foundation plan:** the pier, footing or slab layout and the attachment points for the containers.`,
          `**Floor plans and elevations:** room sizes, door and window positions, and the exterior views.`,
          `**Structural details:** the steel framing around every cut opening and the connections between stacked or joined modules.`,
          `**Mechanical, electrical and plumbing:** where services enter, run and terminate.`,
          `**Energy and insulation details:** the wall and roof build-up that meets your local code.`,
        ],
        image: img(PLANS, '2', `Small model house on top of architectural plans with a tape measure and pencil`, `Plans are the document your building department reviews.`),
      },
      {
        heading: `Questions to ask a designer or home manufacturer`,
        paragraphs: [
          `Whether you commission custom building plans for shipping container homes or buy a prefab unit with plans included, ask these questions before you commit. The answers tell you how complete the design really is:`,
        ],
        bulletPoints: [
          `Are the drawings stamped by a licensed engineer or architect in my state?`,
          `Do the plans show how every cut opening is reinforced?`,
          `Which container size and grade does the design assume?`,
          `Which insulation system and energy code does the design meet?`,
          `What foundation does the plan require, and is that drawing included?`,
          `Can the layout be changed, and what does a change cost?`,
        ],
      },
      {
        heading: `Plan for insulation, plumbing and electrical early`,
        paragraphs: [
          `Insulation and wall finishes take space from an already narrow interior. Spray foam, a framed wall and drywall can each take a few inches, so the inside width of about 7'8" becomes noticeably tighter once the home is finished. A good plan allows for this from the start instead of discovering it during the build.`,
          `Group the wet rooms. Placing the kitchen and bath along one wall keeps plumbing runs short and cheap. Decide where the electrical panel and the mini-split heat pump will sit, and leave a clear route for wiring, since cutting steel later is expensive.`,
        ],
      },
      {
        heading: `Design around the structure, not against it`,
        paragraphs: [
          `The corrugated walls and the corner posts carry the load of the container. Cutting a large opening removes part of that strength, so a good plan keeps openings between the corner posts, adds a steel frame around each one, and avoids removing a whole long wall unless an engineer has designed for it.`,
          `This is also where [how much container homes cost](/guides/how-much-do-shipping-container-homes-cost/) is decided. A plan that uses the module as it comes needs less welding and less steel than one that fights it. Our [size guide](/guides/shipping-container-sizes/) lists the exact inside and door dimensions you will design around.`,
        ],
      },
    ],
    featuredProducts: ['40ft-luxury-good-quality-prefab-modern-container-home', '2-bedroom-refurbished-shipping-container-home', 'luxury-3-bedroom-prefabricated-modular-container-home-villa', '20ft-pre-assembled-container-home'],
    leadModel: 'Container home or cabin',
    faqs: [
      {
        question: `Can I use regular house plans for a container home?`,
        answer: `Not directly. Container homes need plans drawn for the steel structure, with reinforced openings and engineered connections. A designer can adapt a standard layout to the 8-foot grid.`,
      },
      {
        question: `How big is a one-container home?`,
        answer: `A 20ft container is 160 square feet outside and a 40ft container is 320 square feet. A 40ft gives roughly 300 square feet of usable floor, which fits a studio or a compact one-bedroom home.`,
      },
      {
        question: `Do I need an engineer for container home plans?`,
        answer: `Often yes. Cutting openings, stacking containers and meeting local snow, wind or seismic requirements usually need an engineer's stamp. Your building department will say what it requires.`,
      },
      {
        question: `What is the smallest practical container home?`,
        answer: `A single 20ft container works as a tiny home, office or guest house. For full-time living most people choose at least one 40ft high cube.`,
      },
      {
        question: `How many bedrooms can fit in a 40ft container?`,
        answer: `A 40ft container gives about 300 square feet of usable floor. That fits one bedroom with a bath, kitchen and living area in a row, or a studio. Two bedrooms in one 40ft is tight because the inside width is only about 7'8", so most two-bedroom plans join two containers.`,
      },
      {
        question: `Is it cheaper to build a shipping container house?`,
        answer: `Not always. The steel shell is inexpensive, but cutting openings, insulation, a foundation, utilities and permits add up. A ready-made prefab home starts from ${price('custom-20ft-shipping-container-house')} for a custom 20ft house, which can be easier to budget. See the [cost of container homes](/guides/how-much-do-shipping-container-homes-cost/) for the full breakdown.`,
      },
    ],
    relatedCategories: ['/shipping-container-homes-for-sale/', '/3-bedroom-shipping-container-homes-for-sale/', '/prefab-shipping-container-homes/'],
    relatedGuides: ['/guides/how-to-build-a-shipping-container-home/', '/guides/shipping-container-home-foundations/'],
  },

  // ------------------------------------------------------------------ 5. BUILD
  {
    slug: BUILD,
    path: `/guides/${BUILD}/`,
    category: 'container-homes',
    navLabel: 'How to Build a Container Home',
    h1: 'How to Build a Shipping Container Home, Step by Step',
    title: 'How to Build Shipping Container Homes: Step-by-Step',
    metaDescription:
      'How to build shipping container homes in 8 steps: site, foundation, setting, cutting, insulation, systems and finishing, plus what to leave to pros.',
    primaryKeyword: 'how to build shipping container homes',
    keywordMetrics: '390 / KD 0',
    supportingKeywords: ['diy shipping container home', 'shipping container home construction'],
    publishedDate: PUBLISHED,
    updatedDate: UPDATED,
    summary: `Learning how to build shipping container homes is mostly learning the order of the work: plan and permits, foundation, setting the steel, cutting and framing openings, insulation, building systems and finishes. This guide walks through each step and shows where a DIY shipping container home needs a professional.`,
    heroImage: img(BUILD, 'hero', 'Workers welding a steel frame for a modular building on an outdoor build site'),
    keyTakeaways: [
      `The order matters: permits, foundation, set the containers, cut and frame openings, insulate, run systems, then finish.`,
      `Closed-cell spray foam or a well-detailed insulation system is essential. Bare steel sweats and gets hot or cold quickly.`,
      `Structural welding, electrical, gas and plumbing should be done by licensed professionals and inspected.`,
      `A DIY shipping container home is realistic for the finishing work, not for the structure.`,
    ],
    sections: [
      {
        heading: `How to build shipping container homes: the steps at a glance`,
        paragraphs: [
          `The order of work is the same for almost every project. This table shows each stage, what happens and who normally does it. The sections after it explain each step in detail.`,
        ],
        table: {
          caption: `Build stages and who does the work`,
          headers: ['Step', 'What happens', 'Who does it'],
          rows: [
            ['1. Plan and permits', 'Drawings, engineering and permit approval', 'Designer, engineer, you'],
            ['2. Foundation', 'Piers, footings or slab poured and inspected', 'Contractor'],
            ['3. Set the containers', 'Delivery and crane or truck placement', 'Delivery crew'],
            ['4. Cut and frame openings', 'Doors and windows cut and reinforced in steel', 'Certified welder'],
            ['5. Insulate and seal', 'Spray foam or rigid insulation, vapor control', 'Insulation contractor'],
            ['6. Systems', 'Electrical, plumbing and heating and cooling', 'Licensed trades'],
            ['7. Finish', 'Interior, flooring, cladding and coatings', 'Contractor or DIY'],
          ],
        },
      },
      {
        heading: `Before you build: land, rules and budget`,
        paragraphs: [
          `Every successful project starts with three checks. First, confirm the land allows a home and a container-based one specifically, since zoning and building codes decide that. Second, learn what the building department requires for permits and drawings, as covered in our [permits guide](/guides/shipping-container-permits-by-state/). Third, set a realistic budget that includes foundation, utilities and a contingency, using the [container home cost guide](/guides/how-much-do-shipping-container-homes-cost/).`,
          `Do this before you buy anything. A container you cannot place is the most expensive mistake in the whole process.`,
        ],
      },
      {
        heading: `Step 1: Choose the container and finalize the plan`,
        paragraphs: [
          `For homes, a 40ft high cube is the usual base. The extra foot of height leaves comfortable headroom once the floor and ceiling are insulated and finished. One-trip containers have the straightest steel and the least rust, which saves treatment time. Used containers cost less and work well if you inspect them carefully, as explained in the [buying checklist](/guides/buying-a-used-shipping-container-checklist/). A [used 40ft high cube](/products/40ft-high-cube-used-shipping-container/) is a common budget starting point.`,
          `Finalize your layout with the 8-foot grid in mind. The [home plans guide](/guides/shipping-container-home-plans/) shows layouts from a studio to a multi-bedroom build. Compare [40ft high cube containers](/40ft-high-cube-shipping-containers-for-sale/) starting at ${catFrom('/40ft-high-cube-shipping-containers-for-sale/')}.`,
        ],
        quoteAfter: true,
      },
      {
        heading: `Step 2: Prepare the site and the foundation`,
        paragraphs: [
          `Clear and grade the site, make sure water drains away from the building, and give the delivery truck a straight approach. Then build the foundation. The right type depends on soil, climate and slope, and the choices are covered in the [foundation guide](/guides/shipping-container-home-foundations/).`,
          `Get the foundation level. A container that is out of level will bind its doors and windows and strain its frame.`,
        ],
      },
      {
        heading: `Step 3: Set the containers`,
        paragraphs: [
          `Containers arrive on a tilt-bed truck or are lifted into place by crane, depending on access. They are then set on the foundation and fixed to it with welded plates or anchor connections. Stacked containers are connected with engineered corner connections. Read [delivery and site prep](/guides/shipping-container-delivery-and-site-prep/) so the truck and crane have what they need.`,
        ],
      },
      {
        heading: `Step 4: Cut and frame the openings`,
        paragraphs: [
          `Doors, windows and the openings between joined containers are cut with a plasma cutter or torch, and each one is framed with steel tube before the cut is finished. This keeps the wall strong. It is structural welding and it should be done by a certified welder, to the details on your drawings.`,
          `Painting or sealing the cut edges right away prevents rust from starting where the factory coating is removed.`,
        ],
        image: img(BUILD, '1', `Welder wearing a mask joining steel members on a metal frame in a workshop`, `Framing each opening in steel keeps the container wall strong.`),
      },
      {
        heading: `Step 5: Insulate and seal`,
        paragraphs: [
          `Steel conducts heat and cold, so insulation is the most important comfort decision in a container home. Closed-cell spray foam seals gaps and prevents condensation on the steel, and rigid foam with a framed interior wall is another common route. Insulating the roof matters as much as the walls.`,
          `Whatever system you choose, manage moisture and ventilation. A tightly sealed steel box needs planned airflow to stay dry inside.`,
        ],
        image: img(BUILD, '2', `Worker pressing pink fiberglass insulation into a wall cavity`, `Insulation is where a container home gains or loses comfort.`),
      },
      {
        heading: `Step 6: Electrical, plumbing and HVAC`,
        paragraphs: [
          `Run wiring and plumbing before the interior walls close. Mini-split heat pumps are a popular choice for heating and cooling a container home because they are efficient in a small, well-insulated space. Electrical, gas and plumbing work should be carried out by licensed trades and passed by the inspector.`,
        ],
      },
      {
        heading: `Step 7: Finishing inside and out`,
        paragraphs: [
          `With the shell, insulation and systems complete, the finishing begins: interior walls and ceiling, flooring, kitchen and bath, then exterior cladding, roof details and paint or coating. A good exterior coating protects the steel for years, and decks, steps and porches turn the box into a home.`,
        ],
      },
      {
        heading: `How long does the build take?`,
        paragraphs: [
          `Timelines vary widely with permits, weather and the size of the home, so treat any single number with caution. As a rule, the paperwork and approvals take longer than the physical build, and a single-container conversion is quick compared with a multi-module home. The stages that most often slip are permit review, foundation curing and waiting for a crane or a licensed trade.`,
          `You can protect the schedule by lining up the engineer, the welder and the electrician before the container arrives, and by ordering windows and doors early, since they often have long lead times.`,
        ],
      },
      {
        heading: `A DIY shipping container home: what to do yourself and what not to`,
        paragraphs: [
          `A DIY shipping container home is realistic if you keep to the right tasks. Finishing carpentry, painting, flooring, cabinet installation and landscaping are all good DIY work. Structural welding, electrical, gas and plumbing are not, and unpermitted or uninspected work can stop a project or an insurance claim.`,
          `Many owners split the difference: buy a [prefab container home](/prefab-shipping-container-homes/) with the structure and systems complete, and finish the interior themselves. It is the fastest way to learn how to build shipping container homes, and how shipping container home construction works, without taking on the risky parts.`,
        ],
      },
    ],
    featuredProducts: ['40ft-high-cube-used-shipping-container', '40ft-high-cube-one-trip-shipping-container', '20ft-high-cube-shipping-container', '40ft-luxury-good-quality-prefab-modern-container-home'],
    leadModel: '40ft high cube container',
    faqs: [
      {
        question: `How long does it take to build a container home?`,
        answer: `A single-container conversion commonly takes a few months, and a multi-container home takes longer. Permits, delivery scheduling and weather decide the real timeline.`,
      },
      {
        question: `Can I build a shipping container home myself?`,
        answer: `You can do the finishing work yourself, but structural welding, electrical, gas and plumbing should be done by licensed professionals and inspected. Many owners buy a prefab home and finish the interior.`,
      },
      {
        question: `What is the best container for a home?`,
        answer: `A 40ft high cube is the most common choice because of its length and extra headroom. A one-trip unit has the cleanest steel, and a used unit costs less if it is carefully inspected.`,
      },
      {
        question: `Do I need an engineer to build a container home?`,
        answer: `Usually yes for homes. Openings, stacking and local wind, snow or seismic requirements need engineered details, and the building department often asks for a stamp.`,
      },
      {
        question: `Can you legally live in a shipping container?`,
        answer: `In many places yes, but it depends on your city, county and any HOA. A container home usually has to meet the same building, zoning and utility rules as any other house, and some areas restrict it. Check with your building department before you buy, and see our [permits by state guide](/guides/shipping-container-permits-by-state/).`,
      },
    ],
    relatedCategories: ['/40ft-high-cube-shipping-containers-for-sale/', '/shipping-container-homes-for-sale/', '/prefab-shipping-container-homes/'],
    relatedGuides: ['/guides/shipping-container-home-foundations/', '/guides/shipping-container-home-plans/'],
  },

  // ------------------------------------------------------------------ 6. FOUNDATIONS
  {
    slug: FOUND,
    path: `/guides/${FOUND}/`,
    category: 'container-homes',
    navLabel: 'Container Home Foundations',
    h1: 'Foundations for Shipping Container Homes: Which Type Is Best?',
    title: 'Foundations for Shipping Container Homes: Piers & Slabs',
    metaDescription:
      'Foundations for shipping container homes compared: piers, strip footings and slabs, with pros, cons, soil and frost advice for each.',
    primaryKeyword: 'foundations for shipping container homes',
    keywordMetrics: '140 / KD 5',
    supportingKeywords: ['shipping container foundation', 'shipping container house foundation'],
    publishedDate: PUBLISHED,
    updatedDate: UPDATED,
    summary: `The right foundation keeps a container home level, dry and safe for decades. This guide compares the three main foundations for shipping container homes, concrete piers, strip footings and a slab, and explains how soil, frost and slope decide which one to use.`,
    heroImage: img(FOUND, 'hero', 'Workers assembling steel rebar cages for concrete footings'),
    keyTakeaways: [
      `A container home needs a level, stable foundation. Sitting a home directly on soil leads to rust and settling.`,
      `Concrete piers are the lowest-cost and fastest option, and suit sloped or uneven sites.`,
      `Strip footings carry heavier or stacked builds. A slab suits flat sites and full utility runs.`,
      `Footings must reach below the local frost depth. Your building department sets the rules.`,
    ],
    sections: [
      {
        heading: `Why a shipping container foundation matters`,
        paragraphs: [
          `A shipping container foundation does three jobs. It keeps the steel level, so doors, windows and the frame work as designed. It keeps the container off wet ground, which stops the steel rusting from underneath. And it spreads the load, since a container's weight is concentrated at its four corners and along its two long bottom rails.`,
          `Good foundations for shipping container homes are also a code matter. A permanent home needs a foundation your building department accepts, and the design depends on soil, frost depth, wind, seismic risk and slope. Every shipping container house foundation is a site-specific design, so use the options below as a starting point for a conversation with an engineer, not as a finished specification.`,
        ],
        image: img(FOUND, '1', `Cross-section diagram comparing concrete piers, strip footings and a slab under a shipping container`, `Three common foundations compared.`),
      },
      {
        heading: `Option 1: Concrete piers`,
        paragraphs: [
          `Piers are individual concrete columns placed under the container's corners and, for longer boxes, along the sides. They are quick and economical, work on sloped ground, and leave an air gap under the home that keeps it dry. A 40ft container typically needs piers at the corners and at set points along the long rails.`,
          `The piers must be level to each other and deep enough to sit below the frost line. The air gap needs insulation under the floor, because steel loses heat quickly.`,
        ],
        quoteAfter: true,
      },
      {
        heading: `Option 2: Strip footings`,
        paragraphs: [
          `A strip footing is a continuous concrete strip under each long wall of the container, often topped with a short stem wall. It spreads the load evenly, so it suits heavier builds, stacked containers and softer soil. It costs more than piers because it uses more concrete and excavation.`,
          `The footing depth and width come from the engineer or the local code, based on soil and frost depth.`,
        ],
      },
      {
        heading: `Option 3: A concrete slab`,
        paragraphs: [
          `A reinforced slab under the whole container gives a flat, continuous base and makes utility runs and a ground-level entry easy. It works best on flat sites with good drainage, and it is the most expensive of the three. Insulate under and around the slab in cold climates so the floor does not become a heat leak.`,
          `On wet or sloped sites a slab needs more preparation, which is why piers or footings are often the better value there.`,
        ],
        image: img(FOUND, '2', `Wet concrete being poured from a hose into a formed foundation`, `Concrete footings and slabs are poured to an engineer's design.`),
      },
      {
        heading: `How to choose the right foundation`,
        paragraphs: [`Match the foundation to the site and the build. As a starting point:`],
        bulletPoints: [
          `**Sloped or uneven land:** concrete piers adjust to the slope and cost least.`,
          `**Stacked or heavy multi-container builds:** strip footings or an engineered slab.`,
          `**Flat ground with full utilities:** a slab, if drainage is good.`,
          `**Cold climate:** make sure footings are below frost depth and the floor is insulated.`,
          `**Wet or clay soil:** ask an engineer, since soil movement can shift a foundation.`,
        ],
      },
      {
        heading: `Foundations for shipping container homes in cold climates`,
        paragraphs: [
          `Frost is the main extra concern in northern climates. Water in the soil freezes and expands, and the ground can heave a foundation that is not deep enough. Footings must go below the local frost depth, which is why the same shipping container house foundation can be quite different in Texas and in Minnesota.`,
          `Insulate the floor as well. A container floor sitting over a ventilated air gap loses heat quickly, so cold-climate builds add insulation under the floor or choose a frost-protected slab with insulation around its edge. The warmer the home, the more the foundation detail matters.`,
        ],
      },
      {
        heading: `Protect the steel from moisture underneath`,
        paragraphs: [
          `A container's weak point is its underside, where cross-members and the floor sit close to damp ground. A good foundation keeps the steel dry, with a clear air gap or a sealed contact with the concrete. The usual measures are:`,
        ],
        bulletPoints: [
          `A protective coating on the underside and cross-members before the container is set.`,
          `A gap or a waterproof layer between the steel and the concrete.`,
          `Ground sloped away from the building, with drainage so water never sits beneath it.`,
          `A vapor barrier on the ground under a raised container.`,
        ],
      },
      {
        heading: `Anchoring against wind and earthquakes`,
        paragraphs: [
          `A container is heavy, but an empty one is lighter than people expect, and a strong wind can move it. Homes in high-wind or seismic areas need the container fixed to the foundation, usually with welded steel plates or engineered anchor connections that tie each corner casting to the concrete. These details are drawn by an engineer and checked by the building department, as the [permits guide](/guides/shipping-container-permits-by-state/) explains.`,
          `If you are comparing finished homes, ask how each one is anchored. Our [container homes for sale](/shipping-container-homes-for-sale/) list their foundation requirements, for example the [20ft container house](/products/custom-20ft-shipping-container-house/).`,
        ],
      },
      {
        heading: `Timeline and what to expect on site`,
        paragraphs: [
          `Foundations take time to schedule, not just to build. Piers are the quickest, since they can be poured and set in a short stretch. Strip footings and slabs need forms, reinforcement and inspections, and concrete needs about 28 days to reach its full design strength, so plan the container delivery for after the concrete is ready to carry load.`,
          `Tell your delivery crew when the foundation will be finished and book the truck or crane for that week, not before. A foundation that is still curing cannot take the weight of a container, and a container sitting on a truck waiting for it is an expense nobody wants.`,
        ],
      },
      {
        heading: `Level, drainage and what the inspector checks`,
        paragraphs: [
          `Whatever you choose, get the tops of the foundation level before the containers arrive. Slope the ground away from the building so water never pools under it. Your inspector will usually check the excavation, the steel reinforcement and the finished concrete before the containers are set, so schedule the inspections before the pour, not after.`,
          `Once the foundation is ready, follow the [delivery and site prep](/guides/shipping-container-delivery-and-site-prep/) checklist and the [build steps](/guides/how-to-build-a-shipping-container-home/). The cost of the foundation is one line of the [container home budget](/guides/how-much-do-shipping-container-homes-cost/).`,
        ],
      },
    ],
    featuredProducts: ['custom-20ft-shipping-container-house', '2-bedroom-refurbished-shipping-container-home', '40ft-high-cube-used-shipping-container', '40ft-modified-container-house'],
    leadModel: 'Container home or cabin',
    faqs: [
      {
        question: `Do shipping container homes need a foundation?`,
        answer: `Yes. A permanent container home needs a level, stable foundation that your building department accepts. Piers, strip footings and slabs are the three common choices.`,
      },
      {
        question: `Can a shipping container sit directly on the ground?`,
        answer: `For temporary storage on level, well-drained ground it can sit on gravel or concrete blocks. For a home it should not, because ground contact causes rust and settling.`,
      },
      {
        question: `How deep should container home footings be?`,
        answer: `Footings must go below the local frost depth, which varies by region, and the building department or engineer sets the exact figure for your site.`,
      },
      {
        question: `Which foundation is cheapest for a container home?`,
        answer: `Concrete piers are usually the lowest-cost option and also suit sloped sites. A full slab usually costs the most.`,
      },
    ],
    relatedCategories: ['/shipping-container-homes-for-sale/', '/prefab-shipping-container-homes/', '/shipping-container-homes/'],
    relatedGuides: ['/guides/how-to-build-a-shipping-container-home/', '/guides/shipping-container-delivery-and-site-prep/'],
  },

  // ------------------------------------------------------------------ 7. IDEAS
  {
    slug: IDEAS,
    path: `/guides/${IDEAS}/`,
    category: 'container-homes',
    navLabel: 'Container Home Ideas',
    h1: 'Shipping Container Homes Ideas: Layouts, Exteriors and Interiors',
    title: 'Shipping Container Homes Ideas: Layouts & Interiors',
    metaDescription:
      'Shipping container homes ideas: compact studios, stacked container designs, courtyard plans, rooftop decks and warm interiors, with real homes to compare.',
    primaryKeyword: 'shipping container homes ideas',
    keywordMetrics: '480 / KD 16',
    supportingKeywords: ['modern shipping container homes', 'shipping container homes interior'],
    publishedDate: PUBLISHED,
    updatedDate: UPDATED,
    summary: `The best shipping container homes ideas use the shape of the box instead of hiding it. This guide covers compact single-container layouts, two-story stacks, courtyard plans, rooftop decks, modern exteriors and warm interiors, with real homes you can look at and price.`,
    heroImage: img(IDEAS, 'hero', 'Colorful stacked shipping container building with round windows and a painted mural'),
    keyTakeaways: [
      `Stacking, offsetting and joining containers makes the most striking layouts, and each needs engineering.`,
      `Large glass openings and a timber or pale interior make a steel box feel bright and warm.`,
      `Rooftop decks and covered porches double the usable space of a small footprint.`,
      `Start from a design you can actually buy or build, then adapt it.`,
    ],
    sections: [
      {
        heading: `Shipping container homes ideas to start with: compact single-container homes`,
        paragraphs: [
          `The simplest of all shipping container homes ideas is a single container used well. A 20ft box makes a studio, guest house or backyard office, and a 40ft high cube holds a comfortable one-bedroom home. Keep the plan linear, put large windows on the long wall, and add a glazed door at one end for light and views.`,
          `A deck or porch along the long side extends the living space for little cost. Compare compact designs such as the [modern single-storey house with a deck](/products/modern-single-storey-container-house-with-spacious-deck/) and the [20ft container house](/products/custom-20ft-shipping-container-house/).`,
        ],
      },
      {
        heading: `Two-story and stacked designs`,
        paragraphs: [
          `Stacking containers is the signature move of modern shipping container homes. Placing one box above another, or offsetting the upper level so it cantilevers over the lower, doubles the floor area on the same footprint and creates a dramatic shape. The upper box can be rotated to form an overhang that shades a porch.`,
          `Stacks need engineered connections and a stronger foundation, but the result is a home that looks designed rather than delivered. See our [2-story container home with a rooftop deck](/products/2-story-shipping-container-home-with-rooftop-deck/) and the [duplex home with an outdoor deck](/products/luxury-1bhk-duplex-container-home-with-spacious-outdoor-deck/).`,
        ],
        image: img(IDEAS, '1', `Row of green modular buildings with large dark-framed windows`, `Repeating modules with large windows gives a clean, modern look.`),
        quoteAfter: true,
      },
      {
        heading: `Shipping container layout ideas: courtyard, L-shaped and U-shaped`,
        paragraphs: [
          `Arranging containers around a courtyard gives private outdoor space and keeps every room on an exterior wall. An L shape separates living and sleeping wings, and a U shape wraps a patio. These plans suit multi-bedroom families and let you build in stages, adding a module when the budget allows.`,
          `The [plans guide](/guides/shipping-container-home-plans/) shows how modules combine into larger layouts, and our [3-bedroom container homes](/3-bedroom-shipping-container-homes-for-sale/) are real examples.`,
        ],
      },
      {
        heading: `Rooftop decks and outdoor living`,
        paragraphs: [
          `A container's flat, strong roof is ideal for a deck, a garden or solar panels. Add a spiral or straight stair, a railing and a shade structure, and a 160-square-foot box gains a second living room under the sky. Covered porches and sliding glass doors blur the line between inside and outside, which makes a small home feel much larger.`,
        ],
      },
      {
        heading: `Modern shipping container homes: exteriors that work`,
        paragraphs: [
          `Modern shipping container homes usually either celebrate the steel or cover it. Celebrating means keeping the corrugation, choosing a strong paint color and framing the windows in black. Covering means cladding the box in timber, fiber cement or metal panels so it reads as a conventional house. Both work, and mixing them, with timber on one volume and steel on another, is very popular.`,
          `Whichever route you take, protect the steel with a quality exterior coating and insulate the walls, as described in the [build guide](/guides/how-to-build-a-shipping-container-home/).`,
        ],
      },
      {
        heading: `Shipping container homes interior ideas`,
        paragraphs: [
          `The inside of a container is narrow, so smart design matters. Shipping container homes interior ideas that work well include:`,
        ],
        bulletPoints: [
          `**Light, warm finishes:** pale walls, timber ceilings and shiplap soften the steel and brighten the space.`,
          `**Built-in storage:** benches with drawers, a bed platform with storage and full-height shelving use the narrow width efficiently.`,
          `**Glass at the ends:** glazed end doors flood a long room with light and make it feel longer.`,
          `**Skylights and mezzanines:** high cube headroom allows a sleeping loft over the kitchen or bath.`,
          `**Continuous flooring:** one floor material from end to end makes the room feel wider.`,
        ],
        image: img(IDEAS, '2', `Compact modern kitchen with white cabinets, a built-in oven and a wall-mounted air conditioner`, `Compact, efficient kitchens suit a narrow container plan.`),
      },
      {
        heading: `Container home ideas by budget`,
        paragraphs: [
          `Ideas are easy to collect and harder to afford, so match the design to the budget before you fall for a layout. These are real starting prices from our catalog:`,
        ],
        bulletPoints: [
          `**A small single-container home:** the [20ft container house](/products/custom-20ft-shipping-container-house/) starts at ${price('custom-20ft-shipping-container-house')} and suits a guest house, studio or backyard retreat.`,
          `**A comfortable one-bedroom with a deck:** the [modern single-storey house](/products/modern-single-storey-container-house-with-spacious-deck/) starts at ${price('modern-single-storey-container-house-with-spacious-deck')}.`,
          `**A stacked two-story design:** the [2-story home with a rooftop deck](/products/2-story-shipping-container-home-with-rooftop-deck/) starts at ${price('2-story-shipping-container-home-with-rooftop-deck')}.`,
          `**A family villa:** the [4-bedroom 2-story modular home](/products/4-bedroom-2-story-luxury-modular-container-home-villa/) starts at ${price('4-bedroom-2-story-luxury-modular-container-home-villa')}.`,
        ],
      },
      {
        heading: `How to choose between container home ideas`,
        paragraphs: [
          `Three questions narrow a long list of container home ideas quickly. How many people will live in it, since that sets the number of modules. What will the site allow, since a narrow lot may rule out a courtyard plan. And what can you afford to finish, since the more complex the design, the more steel work and engineering it needs.`,
          `Once you have a front runner, read the [plans guide](/guides/shipping-container-home-plans/) to see whether the layout works on the 8-foot grid, and the [cost guide](/guides/how-much-do-shipping-container-homes-cost/) to see what it will really cost.`,
        ],
      },
      {
        heading: `Ideas beyond the home`,
        paragraphs: [
          `Containers make more than houses, and many of the same design ideas carry over. A single 20ft becomes an [insulated office](/shipping-container-offices/) for a backyard or a business, a [workshop](/shipping-container-workshops/) with a roll-up door, or a [cabin](/shipping-container-cabins/) for weekends. Larger boxes become [garages](/shipping-container-garages/) and even [pools](/shipping-container-pools/).`,
          `They also make good first projects. A small office or cabin teaches you about delivery, foundations and permits at a fraction of the scale of a full home, and the same container often becomes the first module of a bigger build later.`,
        ],
      },
      {
        heading: `Off-grid and low-impact ideas`,
        paragraphs: [
          `Container homes suit off-grid living because the roof carries solar panels easily and the small volume is cheap to heat and cool. Pair solar and a battery with a mini-split, a rainwater system and good insulation, and a well-planned container home can run with very low utility use. Check local rules on septic, water and electrical connections first, as covered in the [permits guide](/guides/shipping-container-permits-by-state/).`,
        ],
      },
    ],
    featuredProducts: ['2-story-shipping-container-home-with-rooftop-deck', 'luxury-1bhk-duplex-container-home-with-spacious-outdoor-deck', 'modern-single-storey-container-house-with-spacious-deck', '4-bedroom-2-story-luxury-modular-container-home-villa'],
    leadModel: 'Container home or cabin',
    faqs: [
      {
        question: `Can you stack shipping containers to build a two-story home?`,
        answer: `Yes. Containers are designed to stack, but a home needs engineered corner connections and a foundation that carries the added load, so a structural engineer should design it.`,
      },
      {
        question: `How do you make a container home feel bigger?`,
        answer: `Use large windows or glass end doors, pale finishes, one continuous floor and built-in storage. High cube containers add headroom for a loft or tall ceilings.`,
      },
      {
        question: `What is the best exterior for a container home?`,
        answer: `Either keep the steel with a strong coating or clad it in timber or panels. Both work, and the exterior coating matters more than the style because it protects the steel.`,
      },
      {
        question: `Can I see real container homes before I buy?`,
        answer: `Yes. Browse our [container homes for sale](/shipping-container-homes-for-sale/) for finished designs with photos, starting prices and a request-a-quote button.`,
      },
    ],
    relatedCategories: ['/shipping-container-homes-for-sale/', '/modular-homes-for-sale/', '/prefab-shipping-container-homes/'],
    relatedGuides: ['/guides/shipping-container-home-plans/', '/guides/pros-and-cons-of-shipping-container-homes/', '/guides/two-story-shipping-container-homes/'],
  },
];
