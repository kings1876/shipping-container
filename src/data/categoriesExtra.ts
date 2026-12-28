import { CategoryPageData } from '../types/seo';
import { SITE_IMAGES } from './images';
import { specRow } from './sizes';

// Product categories added from the keyword research (US volume >= 110, KD < 25).
// Prices are starting-price placeholders: confirm against current supplier quotes before launch.
export const EXTRA_CATEGORY_PAGES: CategoryPageData[] = [
  {
    path: '/storage-containers-for-sale/',
    group: 'core',
    navLabel: 'Storage Containers',
    h1: 'Storage Containers for Sale',
    title: 'Steel Storage Containers for Sale | From {from}', // length varies with the listed price
    metaDescription:
      'Storage containers for sale in 10ft, 20ft and 40ft steel from {from}. Lockable, weatherproof and delivered across the USA. Sales only.', // length varies with the listed price
    primaryKeyword: 'storage containers for sale',
    keywordVolume: '14,800',
    keywordKd: '12',
    supportingKeywords: [
      'storage sea containers for sale',
      'storage cargo containers for sale',
      'storage unit containers for sale',
      'cheap storage containers for sale',
      'storage containers for sale near me',
      'large storage containers',
      'extra large storage containers',
      'heavy duty storage containers',
    ],
    priceFrom: 1950,
    image: SITE_IMAGES.catStorage,
    imageAlt: 'Blue steel storage container on a paved lot with more containers stacked behind',
    kicker: 'Steel Storage Containers',
    summary:
      'Wind and watertight steel storage containers for homes, farms, jobsites and businesses. Buy outright, lock it, and keep your equipment, stock or tools dry and secure.',
    overviewParagraphs: [
      'A steel storage container is the same ISO shipping container that crosses oceans, so it is built to take weather, theft attempts and heavy loads. We sell 10ft, 20ft and 40ft units in used wind and watertight grade for the best price, or new one-trip grade for a cleaner finish.',
      'This page covers steel containers only. If you want a plastic bin or a garage shelving unit, a retail store is the better choice. If you want a lockable steel box that holds a vehicle, a workshop of tools or a full store room of stock, choose a size below and request a delivered quote.',
    ],
    highlights: [
      { label: 'Lockable Steel Security', detail: 'Corten steel walls and lockbox-ready door gear stop casual theft far better than a shed.' },
      { label: 'Weatherproof Grade', detail: 'Every used unit is light-tested and door-sealed so rain and snow stay outside.' },
      { label: 'Fast Delivery', detail: 'Tilt-bed delivery to your pad in 2 to 6 business days from our Houston yard.' },
    ],
    specs: [
      specRow('10ft Storage Container (Used WWT)', 'Wind & Watertight', '10', 1950),
      specRow('20ft Storage Container (Used WWT)', 'Wind & Watertight', '20', 2100),
      specRow('40ft Storage Container (Used WWT)', 'Wind & Watertight', '40', 2900),
      specRow('40ft High Cube Storage Container', 'Wind & Watertight', '40hc', 3150),
    ],
    deliveryInfo: {
      method: 'Tilt-bed rollback truck for ground-level placement',
      leadTime: '2 to 6 business days from cleared order',
      clearanceRequired: '60 ft straight-line clearance for 20ft; 100 ft for 40ft tilt-bed',
      sitePrep: 'Level gravel, concrete blocks or a slab; keep the doors facing clear ground',
    },
    relatedCategories: [
      '/shipping-containers-for-sale/',
      '/used-shipping-containers-for-sale/',
      '/10ft-shipping-containers-for-sale/',
      '/20ft-shipping-containers-for-sale/',
      '/metal-storage-buildings/',
    ],
    relatedGuides: [
      '/guides/reefer-containers-for-sale/',
      '/guides/metal-storage-containers/',
      '/guides/shipping-container-sizes/',
      '/guides/shipping-container-delivery-and-site-prep/',
      '/guides/shipping-container-grades-explained/',
    ],
    faqs: [
      {
        question: 'Which size storage container should I buy?',
        answer:
          'A 10ft container suits tools and seasonal gear, a 20ft holds a small shop or the contents of a two-bedroom home, and a 40ft stores vehicles, bulk stock or a full jobsite. If you are unsure, go one size up.',
      },
      {
        question: 'Can I put a storage container on my own land?',
        answer:
          'Often yes, but some cities and HOAs require a permit or limit placement. Check local zoning before you order. Our permits guide lists the common rules by state.',
      },
    ],
  },
  {
    path: '/shipping-container-pools/',
    group: 'modified',
    navLabel: 'Container Pools',
    h1: 'Shipping Container Pools for Sale',
    title: 'Shipping Container Pools | Plunge & Swim Pools', // 46 chars
    metaDescription:
      'Buy a shipping container pool built from a 20ft or 40ft steel container. Above-ground and in-ground models with decks and windows, from {from}.', // length varies with the listed price
    primaryKeyword: 'shipping container pool',
    keywordVolume: '12,100',
    keywordKd: '4',
    supportingKeywords: [
      'shipping container pool cost',
      'shipping container pool with deck',
      'shipping container pool houses',
      'shipping container pool near me',
      'conex box swimming pool',
    ],
    priceFrom: 24500,
    image: SITE_IMAGES.catPool,
    imageAlt: 'Swimming pool and building made from shipping containers beside a timber deck',
    kicker: 'Modified Container Pools',
    summary:
      'A steel shipping container converted into a watertight pool shell. Choose a 20ft plunge pool or a 40ft swim pool, above ground or set into the ground, with optional deck, window and heater packages.',
    overviewParagraphs: [
      'We start with a one-trip ISO container, reinforce the walls, cut the top open and weld a continuous structural frame around the opening. The inside is lined and sealed with a pool-grade finish. The finished shell arrives on a flatbed and is set with a crane.',
      'A container pool installs faster than a poured concrete pool and needs far less excavation, which helps with tight lots and fast timelines. Pricing depends on the size, the finish and whether you want an in-ground or above-ground set.',
    ],
    highlights: [
      { label: 'Faster Than Concrete', detail: 'A delivered shell can be set and filled in days, not months.' },
      { label: 'Reinforced Steel Frame', detail: 'Boxed wall cutouts and a welded top frame carry the water load.' },
      { label: 'Plug-and-Play Options', detail: 'Add a viewing window, deck, steps, heater and filtration package.' },
    ],
    specs: [
      specRow('20ft Plunge Pool (Above Ground)', 'One-Trip Modified', '20', 24500),
      specRow('20ft Plunge Pool (In-Ground)', 'One-Trip Modified', '20', 28900),
      specRow('40ft Swim Pool with Deck', 'One-Trip Modified', '40', 36500),
      specRow('40ft Swim Pool (In-Ground)', 'One-Trip Modified', '40hc', 41500),
    ],
    deliveryInfo: {
      method: 'Flatbed delivery with crane set onto a prepared pad or excavation',
      leadTime: '8 to 12 weeks for fabrication, plus delivery',
      clearanceRequired: 'Crane access and overhead clearance; site survey recommended',
      sitePrep: 'Compacted level base for above-ground; engineered excavation for in-ground',
    },
    relatedCategories: [
      '/modified-shipping-containers/',
      '/shipping-container-homes-for-sale/',
      '/shipping-container-cabins/',
      '/shipping-container-offices/',
    ],
    relatedGuides: [
      '/guides/container-pools-for-sale/',
      '/guides/shipping-container-cost/',
      '/guides/shipping-container-permits-by-state/',
      '/guides/shipping-container-delivery-and-site-prep/',
    ],
    faqs: [
      {
        question: 'How much does a shipping container pool cost?',
        answer:
          'Our container pools start at $6,450 for a 20ft portable pool. Finished 20ft plunge pools with glass panels run about $23,000 to $24,500, and 40ft pools range from $9,995 to $36,500. Site work, decking and equipment are extra, and a site survey gives a firm price.',
      },
      {
        question: 'Do I need a permit for a container pool?',
        answer:
          'Almost always. Pools usually need a building permit, fencing and sometimes an engineer sign-off, even when the shell is a container. Check your city or county first.',
      },
    ],
  },
  {
    path: '/shipping-container-offices/',
    group: 'modified',
    navLabel: 'Container Offices',
    h1: 'Shipping Container Offices for Sale',
    title: 'Shipping Container Offices for Sale | From {from}', // length varies with the listed price
    metaDescription:
      'Buy a shipping container office, insulated and wired with HVAC, windows and a steel man door. 10ft, 20ft and 40ft units from {from}. Delivered in the US.', // length varies with the listed price
    primaryKeyword: 'shipping container office',
    keywordVolume: '2,400',
    keywordKd: '0',
    supportingKeywords: [
      'backyard office shed',
      'backyard office pod',
      'prefab office shed',
      'prefab backyard office',
      'modular backyard office',
      'prefabricated backyard office',
      'tiny backyard office',
      'container office with bathroom',
      'storage container for office',
      '20 container office',
    ],
    priceFrom: 11400,
    image: SITE_IMAGES.catOffice,
    imageAlt: 'Yellow steel container converted into an office with windows, set among trees',
    kicker: 'Turnkey Container Offices',
    summary:
      'Shipping container offices for sale from {from}. Insulated, wired and climate-controlled office containers for jobsites, farms, schools and small businesses. Delivered ready to plug in.',
    overviewParagraphs: [
      'A container office gives you a secure, weather-tight workspace without a building permit for new construction in many areas. Each unit is built from a one-trip steel container with framed window and door cutouts, closed-cell spray foam, interior wall finishes, LED lighting and a mini-split heat and cool system.',
      'Choose a single-room 20ft office, a 40ft split office with a reception area, or a 10ft site cabin. We can add restroom, kitchenette and data wiring packages on request.',
    ],
    highlights: [
      { label: 'Insulated and Wired', detail: 'Closed-cell foam, NEC-style electrical package and LED lighting come standard.' },
      { label: 'Heat and Cool Ready', detail: 'Mini-split HVAC keeps the space comfortable in hot and cold climates.' },
      { label: 'Fast Setup', detail: 'Arrives on a flatbed, sits on piers or blocks, and plugs into a standard hookup.' },
    ],
    specs: [
      specRow('10ft Site Office', 'One-Trip Modified', '10', 8900),
      specRow('20ft Insulated Office', 'One-Trip Modified', '20', 11400),
      specRow('40ft Split Office', 'One-Trip Modified', '40', 21900),
    ],
    deliveryInfo: {
      method: 'Flatbed delivery with crane or forklift offload',
      leadTime: '4 to 8 weeks for fabrication, plus delivery',
      clearanceRequired: 'Crane or tilt-bed access depending on size',
      sitePrep: 'Level piers, blocks or a slab, plus an electrical hookup point',
    },
    relatedCategories: [
      '/modified-shipping-containers/',
      '/shipping-container-workshops/',
      '/shipping-container-garages/',
      '/20ft-shipping-containers-for-sale/',
    ],
    relatedGuides: [
      '/guides/container-office-for-sale/',
      '/guides/shipping-container-cost/',
      '/guides/shipping-container-permits-by-state/',
      '/guides/shipping-container-delivery-and-site-prep/',
    ],
    faqs: [
      {
        question: 'How much does a shipping container office cost?',
        answer:
          'Our office containers start at $1,993 for a 10ft self-assembly site office. Fitted 20ft offices run from about $2,997 to $11,400, depending on insulation, glazing and air conditioning. Delivery and extras such as restrooms and data cabling are quoted separately.',
      },
      {
        question: 'Can I use a container office on a jobsite?',
        answer:
          'Yes. Many customers use them as site offices, and they can be moved with a crane or tilt-bed when the project finishes.',
      },
    ],
  },
  {
    path: '/shipping-container-workshops/',
    group: 'modified',
    navLabel: 'Container Workshops',
    h1: 'Shipping Container Workshops for Sale',
    title: 'Shipping Container Workshops for Sale | From $13,200', // 52 chars
    metaDescription:
      'Buy a shipping container workshop with roll-up door, insulation, power and work lighting. 20ft and 40ft models from $13,200, delivered across the USA.', // 150 chars
    primaryKeyword: 'shipping container workshop',
    keywordVolume: '720',
    keywordKd: '0',
    supportingKeywords: [],
    priceFrom: 13200,
    image: SITE_IMAGES.catWorkshop,
    imageAlt: 'Green steel shipping container with a window cut in the side wall',
    kicker: 'Container Workshops',
    summary:
      'Shipping container workshops for sale from $13,200. A secure steel workshop with a roll-up door, insulation, power and bright work lighting. Place it behind the house, on a farm or at a jobsite.',
    overviewParagraphs: [
      'Workshop containers are fabricated from one-trip steel boxes. We cut a framed roll-up door opening, add a steel man door and windows, spray the interior with closed-cell foam and wire in outlets and high-bay LED lights.',
      'They suit woodworking, auto work, 3D printing, craft studios and tool storage. Pick the 20ft for a single bench and storage wall, or a 40ft for multiple stations and larger projects.',
    ],
    highlights: [
      { label: 'Roll-Up Door Access', detail: 'A framed 8ft roll-up door lets you load tools, vehicles and materials easily.' },
      { label: 'Power and Light', detail: 'Pre-wired outlets and LED work lighting ready for hookup.' },
      { label: 'Insulated Interior', detail: 'Closed-cell spray foam reduces condensation and keeps temperatures steadier.' },
    ],
    specs: [
      specRow('20ft Roll-Up Door Workshop', 'One-Trip Modified', '20', 13200),
      specRow('40ft Roll-Up Door Workshop', 'One-Trip Modified', '40', 22800),
    ],
    deliveryInfo: {
      method: 'Flatbed delivery with crane or tilt-bed offload',
      leadTime: '4 to 8 weeks for fabrication, plus delivery',
      clearanceRequired: 'Allow 60 to 100 ft straight-line clearance',
      sitePrep: 'Level pad, blocks or slab; plan a hookup point for power',
    },
    relatedCategories: [
      '/modified-shipping-containers/',
      '/shipping-container-offices/',
      '/shipping-container-garages/',
      '/shipping-container-sheds/',
    ],
    relatedGuides: ['/guides/shipping-container-cost/', '/guides/shipping-container-delivery-and-site-prep/'],
    faqs: [
      {
        question: 'Can I run power tools in a container workshop?',
        answer:
          'Yes. Units are wired with outlets and lighting. For heavy machinery we can add a larger panel and extra circuits. A licensed electrician should make the final hookup.',
      },
    ],
  },
  {
    path: '/shipping-container-garages/',
    group: 'modified',
    navLabel: 'Container Garages',
    h1: 'Shipping Container Garages for Sale',
    title: 'Shipping Container Garages for Sale | From {from}', // length varies with the listed price
    metaDescription:
      'Buy a shipping container garage with an 8ft roll-up door, steel man door and lighting. 40ft high cube garage containers from {from}, delivered in the US.', // length varies with the listed price
    primaryKeyword: 'shipping container garage',
    keywordVolume: '2,900',
    keywordKd: '0',
    supportingKeywords: [
      'man cave shipping container garage',
      '2 shipping container garage',
      'container home garage',
    ],
    priceFrom: 14900,
    image: SITE_IMAGES.catGarage,
    imageAlt: 'Weathered steel shipping container with double doors on a gravel pad',
    kicker: 'Container Garages',
    summary:
      'Shipping container garages for sale from {from}. A steel garage for cars, bikes, boats and tools. A 40ft high cube garage gives double-depth space with a roll-up door and extra headroom.',
    overviewParagraphs: [
      'A container garage is a cost-effective alternative to a stick-built garage. Each unit is a used or one-trip ISO container with a framed roll-up door cut into the end or side, plus a lockable steel man door if you want one.',
      'High cube 40ft containers give extra headroom for lifts, shelving and taller vehicles. Insulation, lighting and electrical are optional extras.',
    ],
    highlights: [
      { label: 'Roll-Up Door Install', detail: 'A framed and welded opening keeps the structure rigid.' },
      { label: 'Secure and Lockable', detail: 'Steel construction with lockable doors protects cars and tools.' },
      { label: 'Optional Power and Insulation', detail: 'Add foam, lights and outlets to turn it into a heated workspace.' },
    ],
    specs: [
      specRow('40ft High Cube Garage', 'Modified Used WWT', '40hc', 14900),
    ],
    deliveryInfo: {
      method: 'Tilt-bed delivery to ground level',
      leadTime: '3 to 6 weeks for modification, plus delivery',
      clearanceRequired: '100 ft of straight clearance for a 40ft unit',
      sitePrep: 'Compacted gravel or concrete pad with a ramp area in front of the door',
    },
    relatedCategories: [
      '/modified-shipping-containers/',
      '/shipping-container-workshops/',
      '/storage-containers-for-sale/',
      '/shipping-container-ramps/',
    ],
    relatedGuides: ['/guides/shipping-container-delivery-and-site-prep/', '/guides/shipping-container-permits-by-state/'],
    faqs: [
      {
        question: 'Will a car fit in a 40ft container garage?',
        answer:
          'Yes. A 40ft high cube holds a full-size car or pickup lengthwise with room left for storage or a workbench. Door width is limited to the standard container width, so measure wider vehicles first.',
      },
    ],
  },
  {
    path: '/shipping-container-cabins/',
    group: 'modified',
    navLabel: 'Container Cabins',
    h1: 'Shipping Container Cabins for Sale',
    title: 'Shipping Container Cabins for Sale | From {from}', // length varies with the listed price
    metaDescription:
      'Buy a shipping container cabin built from a 20ft or 40ft steel container. Insulated, wired and finished inside. Off-grid options, from {from}.', // length varies with the listed price
    primaryKeyword: 'shipping container cabin',
    keywordVolume: '1,300',
    keywordKd: '13',
    supportingKeywords: [
      'off-grid shipping container cabin',
      'hunting cabin shipping container',
      'conex box cabin',
    ],
    priceFrom: 34900,
    image: SITE_IMAGES.catCabin,
    imageAlt: 'Modern black metal cabin with a glass front and wooden deck among forest trees',
    kicker: 'Container Cabins',
    summary:
      'Shipping container cabins for sale from {from}. A finished one-room or two-room cabin built from a steel container for hunting land, weekend retreats and guest quarters. Off-grid packages are available.',
    overviewParagraphs: [
      'Container cabins are insulated, framed and finished inside with durable wall and floor finishes. Windows and doors are boxed in structural steel, so the cabin stays stiff and weather-tight.',
      'Most buyers choose a 20ft cabin with a sleeping area, small kitchen and bath. A 40ft cabin gives a separate bedroom and living area. Add a solar, battery and water package for an off-grid site.',
    ],
    highlights: [
      { label: 'Insulated and Finished', detail: 'Foam insulation, interior walls and flooring are included.' },
      { label: 'Off-Grid Options', detail: 'Solar, battery, water and heating packages for remote land.' },
      { label: 'Steel Strength', detail: 'Corten steel shell resists weather, rot and pests.' },
    ],
    specs: [
      specRow('20ft Container Cabin', 'One-Trip Modified', '20', 34900),
      specRow('40ft Container Cabin', 'One-Trip Modified', '40hc', 58900),
    ],
    deliveryInfo: {
      method: 'Flatbed delivery with crane set onto piers',
      leadTime: '8 to 12 weeks for fabrication, plus delivery',
      clearanceRequired: 'Crane access and a clear approach for a flatbed',
      sitePrep: 'Level piers or a slab; plan for utilities or an off-grid package',
    },
    relatedCategories: [
      '/shipping-container-homes-for-sale/',
      '/tiny-house-container-homes/',
      '/prefab-shipping-container-homes/',
      '/modified-shipping-containers/',
      '/pre-built-cabins/',
    ],
    relatedGuides: ['/guides/shipping-container-cost/', '/guides/shipping-container-permits-by-state/'],
    faqs: [
      {
        question: 'Is a container cabin legal to live in?',
        answer:
          'That depends on local zoning and building codes. Many counties treat a finished cabin like any other small dwelling and require permits. Check with your local planning office before ordering.',
      },
    ],
  },
  {
    path: '/tiny-house-container-homes/',
    group: 'modified',
    navLabel: 'Tiny House Containers',
    h1: 'Tiny House Container Homes for Sale',
    title: 'Tiny House Container Homes for Sale | From {from}', // length varies with the listed price
    metaDescription:
      'Buy a tiny house container home built from a 20ft or 40ft steel container, finished inside with kitchen and bath. Prices from {from}, delivered in the US.', // length varies with the listed price
    primaryKeyword: 'tiny house container',
    keywordVolume: '1,900',
    keywordKd: '18',
    supportingKeywords: [
      'tiny house container homes',
      'container tiny house',
      'shipping container tiny house',
      '2 story tiny homes for sale',
      'finished tiny homes for sale',
      'conex box tiny house',
    ],
    priceFrom: 42900,
    image: SITE_IMAGES.catTiny,
    imageAlt: 'Bright yellow shipping container home on a green lawn',
    kicker: 'Tiny House Container Homes',
    summary:
      'Compact container tiny homes with a full kitchen, bathroom, sleeping area and living space, finished and delivered ready to connect to utilities.',
    overviewParagraphs: [
      'A tiny house container home is one container, finished inside to live in full time or use as a guest house or rental unit. Typical layouts fit a sleeping area, a bathroom and a compact kitchen in 160 to 320 square feet.',
      'You choose the size, window layout and finishes. We build the unit in our shop and ship it as a single module, so there is far less work on site than a conventional build.',
    ],
    highlights: [
      { label: 'Full Kitchen and Bath', detail: 'Each unit includes a kitchenette, bathroom and sleeping area.' },
      { label: 'Single-Module Delivery', detail: 'Arrives finished, so site work is limited to foundation and utilities.' },
      { label: 'Custom Layouts', detail: 'Choose window placement, finishes and optional loft or deck.' },
    ],
    specs: [
      specRow('20ft Tiny Container Home', 'One-Trip Modified', '20', 42900),
      specRow('40ft Tiny Container Home', 'One-Trip Modified', '40hc', 68500),
    ],
    deliveryInfo: {
      method: 'Flatbed delivery with crane set onto foundation',
      leadTime: '10 to 14 weeks for fabrication, plus delivery',
      clearanceRequired: 'Crane access and a clear approach',
      sitePrep: 'Foundation or piers, plus utility hookups',
    },
    relatedCategories: [
      '/shipping-container-homes-for-sale/',
      '/prefab-shipping-container-homes/',
      '/shipping-container-cabins/',
      '/3-bedroom-shipping-container-homes-for-sale/',
      '/prefab-adu/',
    ],
    relatedGuides: ['/guides/how-much-do-shipping-container-homes-cost/', '/guides/shipping-container-permits-by-state/', '/guides/luxury-container-homes/', '/guides/two-story-shipping-container-homes/', '/guides/custom-shipping-container-homes/', '/guides/contemporary-shipping-container-homes/', '/guides/container-homes-texas/', '/guides/container-home-builders/', '/guides/container-home-kits-for-sale/'],
    faqs: [
      {
        question: 'How much does a tiny house container home cost?',
        answer:
          'Our tiny container homes start at $34,999 for a 1 bedroom tiny home with a rooftop deck, and a finished 20ft tiny container home is $42,900. Land, foundation and utility connections are extra.',
      },
    ],
  },
  {
    path: '/shipping-container-sheds/',
    group: 'modified',
    navLabel: 'Container Sheds',
    h1: 'Shipping Container Sheds for Sale',
    title: 'Shipping Container Sheds for Sale | From $4,950', // 47 chars
    metaDescription:
      'Buy a shipping container shed with a steel man door, vents and lockable doors. 10ft and 20ft container sheds from $4,950, delivered across the US.', // 146 chars
    primaryKeyword: 'container shed',
    keywordVolume: '1,000',
    keywordKd: '0',
    supportingKeywords: ['shipping container sheds for sale', 'container shed for sale'],
    priceFrom: 4950,
    image: SITE_IMAGES.catShed,
    imageAlt: 'Row of weathered steel shipping containers in front of a brick wall',
    kicker: 'Container Sheds',
    summary:
      'A tougher alternative to a plastic or wood shed. Steel, lockable and weatherproof, in sizes that fit a backyard, farm or small business.',
    overviewParagraphs: [
      'A container shed is a small steel container, usually 10ft or 20ft, fitted with a steel man door, vents and shelving options. It will not rot, warp or attract termites the way a wooden shed can.',
      'Painted finishes, window options and solar-ready roof vents are available. If you just want plain storage, see our storage containers page instead.',
    ],
    highlights: [
      { label: 'Steel Man Door', detail: 'Add a walk-in door so you do not have to open the full cargo doors.' },
      { label: 'Vented and Weatherproof', detail: 'Roof and wall vents reduce moisture and heat build-up.' },
      { label: 'Low Maintenance', detail: 'Corten steel with a durable paint finish needs little care.' },
    ],
    specs: [
      specRow('10ft Container Shed', 'Modified Used WWT', '10', 4950),
      specRow('20ft Container Shed', 'Modified Used WWT', '20', 6350),
    ],
    deliveryInfo: {
      method: 'Tilt-bed delivery to ground level',
      leadTime: '2 to 4 weeks for modification, plus delivery',
      clearanceRequired: '60 ft straight-line clearance',
      sitePrep: 'Level gravel, blocks or a slab',
    },
    relatedCategories: [
      '/storage-containers-for-sale/',
      '/shipping-container-workshops/',
      '/shipping-container-barns/',
      '/10ft-shipping-containers-for-sale/',
      '/prefab-sheds/',
    ],
    relatedGuides: ['/guides/shipping-container-delivery-and-site-prep/', '/guides/shipping-container-sizes/', '/guides/10-x-10-storage-shed-for-sale/'],
    faqs: [
      {
        question: 'Do I need a permit for a container shed?',
        answer:
          'Many areas treat a container shed like any other accessory structure, and rules depend on size and placement. Check with your local building department.',
      },
    ],
  },
  {
    path: '/prefab-adu/',
    group: 'modified',
    navLabel: 'Prefab ADUs',
    h1: 'Prefab ADU Homes Built from Shipping Containers',
    title: 'Prefab ADU for Sale | Container ADUs From $4,549', // 48 chars
    metaDescription:
      'Buy a prefab ADU built from a 20ft or 40ft steel container: studio, 1 and 2 bedroom backyard units, finished and delivered in the US. From $4,549.', // 146 chars
    primaryKeyword: 'prefab adu',
    keywordVolume: '6,600',
    keywordKd: '2',
    supportingKeywords: [
      'prefab adu homes',
      'backyard adu prefab',
      '1 bedroom adu prefab',
      '2 bedroom adu prefab',
      'modern adu prefab',
      'best prefab adu',
      'prefab adu cost',
      '2 story adu',
    ],
    priceFrom: 4549,
    image: SITE_IMAGES.prodTiny,
    imageAlt: 'Finished 20ft container home with windows and a door, set up as a backyard unit',
    kicker: 'Container ADUs',
    summary:
      'A prefab ADU built from a steel shipping container gives you a finished backyard studio, 1 bedroom or 2 bedroom unit for family, guests or a home office. We sell container ADUs outright from $4,549, delivered across the lower 48 states.',
    overviewParagraphs: [
      'An accessory dwelling unit (ADU) is a second, smaller home on the same lot as your main house. A container ADU is built in the shop, so it arrives with walls, insulation, windows, wiring and plumbing already in place. Your site work is limited to the foundation and utility connections.',
      'Choose a 20ft studio for a guest room or office, a 40ft unit for a 1 bedroom layout with a full kitchen and bath, or a 2 bedroom or 2-story model for a family member who needs more space. Every unit is sold outright, and the starting price is the depot price before delivery.',
      'ADU rules are set by your city or county. Most limit floor area, height and setbacks from the lot line, and some require a permit and inspections before anyone lives in the unit. Check with your planning office before you order, and send us the rules so we can confirm the right model.',
    ],
    highlights: [
      { label: 'Built Off Site', detail: 'Framed, insulated and finished in the shop, so the unit arrives ready to connect.' },
      { label: 'Studio to 2 Bedroom', detail: 'Layouts from a 20ft studio up to 2 bedroom and 2-story container ADUs.' },
      { label: 'Steel Shell', detail: 'Corten steel resists rot, pests and severe weather better than a timber frame.' },
    ],
    specs: [
      specRow('20ft Studio ADU', 'One-Trip Modified', '20', 4549),
      specRow('40ft 1 Bedroom ADU', 'One-Trip Modified', '40hc', 14549),
      specRow('2 Bedroom Container ADU', 'Modified Used WWT', '40hc', 19699),
    ],
    deliveryInfo: {
      method: 'Flatbed delivery with crane set onto the foundation',
      leadTime: '6 to 12 weeks for fabrication, plus delivery',
      clearanceRequired: 'Crane access to the backyard, or a clear side path for a flatbed',
      sitePrep: 'Piers or a slab, plus water, sewer and power stubbed to the pad',
    },
    relatedCategories: [
      '/shipping-container-homes-for-sale/',
      '/tiny-house-container-homes/',
      '/affordable-prefab-homes/',
      '/modular-homes-for-sale/',
    ],
    relatedGuides: [
      '/guides/shipping-container-permits-by-state/',
      '/guides/how-much-do-shipping-container-homes-cost/',
      '/guides/shipping-container-home-foundations/',
    ],
    featuredProducts: [
      'custom-20ft-shipping-container-home-with-water-tank',
      'fully-equipped-20ft-shipping-container-home',
      '20ft-pre-assembled-container-home',
      'customized-40ft-shipping-container-made-into-luxurious-1-bedroom',
      '2-bedroom-refurbished-shipping-container-home',
      'luxury-1bhk-duplex-container-home-with-spacious-outdoor-deck',
    ],
    faqs: [
      {
        question: 'How much does a prefab ADU cost?',
        answer:
          'Our container ADUs start at $4,549 for a 20ft studio shell with basic finishes, around $14,500 for a 40ft 1 bedroom unit and around $19,700 for a 2 bedroom model. Delivery, foundation, permits and utility hookups are extra.',
      },
      {
        question: 'Do I need a permit for a container ADU?',
        answer:
          'In most US cities, yes. An ADU that people live in usually needs a building permit and inspections, and zoning sets its size and placement. Our permits guide covers the common rules by state.',
      },
      {
        question: 'Can I get a 2-story ADU?',
        answer:
          'Yes. We sell 2-story container ADUs with an upper bedroom or deck. Check your local height limit first, as some cities cap ADUs at one story.',
      },
    ],
  },
  {
    path: '/modular-homes-for-sale/',
    group: 'modified',
    navLabel: 'Modular Homes',
    h1: 'Modular Homes for Sale, Built from Steel Containers',
    title: 'Modular Homes for Sale | Steel Container Homes From $6,349', // 58 chars
    metaDescription:
      'Modular homes for sale built from steel shipping containers: 1 to 4 bedroom and 2-story layouts, factory-finished and delivered in the US. From $6,349.', // 151 chars
    primaryKeyword: 'modular homes for sale',
    keywordVolume: '49,500',
    keywordKd: '8',
    supportingKeywords: [
      '2 story modular homes for sale',
      'small modular homes for sale',
      'modular homes for sale with prices',
      'discounted modular homes for sale',
      'cheap modular homes',
      'modular and prefab homes',
      'two story prefab homes',
      'modern prefab homes',
    ],
    priceFrom: 6349,
    image: SITE_IMAGES.homeModularStacked,
    imageAlt: 'Stacked modular container home units with an exterior steel staircase and upper walkway',
    kicker: 'Container Modular Homes',
    summary:
      'Our modular homes for sale are built from steel shipping containers in a factory, then delivered as finished modules. Choose from 1 to 4 bedroom and 2-story layouts, sold outright from $6,349.',
    overviewParagraphs: [
      'A modular home is built in sections off site and set on a foundation at your property. Ours use steel shipping containers as the modules, so each section has a welded steel frame that handles transport, stacking and severe weather better than a timber module.',
      'Single-module homes suit a cabin, guest house or starter home. Two or more modules join side by side for wider living areas, or stack for a 2-story home with a rooftop deck. Prices on this page are depot prices; delivery, the foundation and utility connections are quoted for your site.',
      'Please note these are container-built modular homes. If you are looking for a timber-frame modular home from a regional builder, that is a different product. If you want a steel home that arrives finished, browse the models below.',
    ],
    highlights: [
      { label: 'Factory Finished', detail: 'Insulation, wiring, plumbing and interior finishes are done before delivery.' },
      { label: '1 to 4 Bedrooms', detail: 'Single-module homes up to 4 bedroom, 2-story container villas.' },
      { label: 'Welded Steel Modules', detail: 'Each module is a steel container frame built for transport and stacking.' },
    ],
    specs: [
      specRow('40ft Modular Container Home', 'One-Trip Modified', '40hc', 6349),
      specRow('2-Story Modular Container Home', 'One-Trip Modified', '40hc', 17000),
      specRow('4 Bedroom 2-Story Modular Home', 'One-Trip Modified', '40hc', 48000),
    ],
    deliveryInfo: {
      method: 'Flatbed delivery per module, set by crane onto the foundation',
      leadTime: '8 to 14 weeks for fabrication, plus delivery',
      clearanceRequired: 'Crane access and a clear approach for each flatbed',
      sitePrep: 'Engineered foundation, plus utility connections at the pad',
    },
    relatedCategories: [
      '/shipping-container-homes-for-sale/',
      '/prefab-shipping-container-homes/',
      '/3-bedroom-shipping-container-homes-for-sale/',
      '/affordable-prefab-homes/',
    ],
    relatedGuides: [
      '/guides/how-much-do-shipping-container-homes-cost/',
      '/guides/shipping-container-home-foundations/',
      '/guides/pros-and-cons-of-shipping-container-homes/',
    ],
    featuredProducts: [
      '40ft-luxury-good-quality-prefab-modern-container-home',
      '2-story-shipping-container-home-with-rooftop-deck',
      '2-bedroom-refurbished-shipping-container-home',
      'luxury-40ft-prefab-container-house-with-easy-folding-sandwich-panels',
      '4-bedroom-2-story-luxury-modular-container-home-villa',
      'luxury-3-bedroom-prefabricated-modular-container-home-villa',
    ],
    faqs: [
      {
        question: 'How much do your modular homes cost?',
        answer:
          'Single-module container homes start at $6,349. 2-story models start around $17,000, and 3 to 4 bedroom villas run from about $48,000 to $95,700. Delivery, foundation and utility work are quoted separately.',
      },
      {
        question: 'Can a container modular home get a mortgage?',
        answer:
          'Some lenders finance modular homes on a permanent foundation that meet local building code. Speak to your lender early and ask what inspections and documents they need.',
      },
    ],
  },
  {
    path: '/affordable-prefab-homes/',
    group: 'modified',
    navLabel: 'Affordable Prefab Homes',
    h1: 'Affordable Prefab Homes Built from Shipping Containers',
    title: 'Affordable Prefab Homes | Container Homes From $4,049', // 53 chars
    metaDescription:
      'Affordable prefab homes built from 20ft and 40ft steel containers, finished inside and delivered across the US. Budget models from $4,049. Sales only.', // 149 chars
    primaryKeyword: 'affordable prefab homes',
    keywordVolume: '3,600',
    keywordKd: '0',
    supportingKeywords: [
      'cheap prefab homes',
      'budget prefab homes',
      'inexpensive prefab homes',
      'economical prefab homes',
      'prefab homes low cost',
      'most affordable prefab homes',
      'prefab homes to buy',
      'prefab small house for sale',
      'small house prefab homes',
      'affordable container homes for sale',
    ],
    priceFrom: 4049,
    image: SITE_IMAGES.catTiny,
    imageAlt: 'Bright yellow shipping container home on a green lawn',
    kicker: 'Budget Container Homes',
    summary:
      'Affordable prefab homes built from steel shipping containers, from $4,049 at the depot. These are our lowest-priced 20ft and 40ft container homes, finished inside and sold outright with delivery across the lower 48 states.',
    overviewParagraphs: [
      'Most of the cost of a conventional small home is labor on site. A container home is built in the shop around a steel shell that already has a floor, walls and roof, which is why the starting prices on this page are well below a site-built house of the same size.',
      'The budget models below are 20ft and 40ft homes with simple layouts: an open living and sleeping area, a compact kitchen and a bathroom. Higher trims add more windows, better insulation and upgraded finishes. Every price shown is the depot price; delivery is quoted for your ZIP code.',
      'Budget for the full project, not just the unit. Plan for a foundation or piers, utility connections, permits and delivery. Our container home cost guide breaks these down.',
    ],
    highlights: [
      { label: 'From $4,049', detail: 'Our lowest-priced container homes, sold outright at the depot price.' },
      { label: 'Built Off Site', detail: 'Shop-built around a steel shell, cutting site labor and build time.' },
      { label: 'Clear Upgrades', detail: 'Add windows, insulation or finishes only where you need them.' },
    ],
    specs: [
      specRow('20ft Budget Container Home', 'One-Trip Modified', '20', 4049),
      specRow('20ft Prefab Container House', 'One-Trip Modified', '20', 6430),
      specRow('40ft Budget Container House', 'One-Trip Modified', '40hc', 7549),
    ],
    deliveryInfo: {
      method: 'Flatbed or tilt-bed delivery, crane set where needed',
      leadTime: '4 to 10 weeks for fabrication, plus delivery',
      clearanceRequired: 'A clear approach for the truck and crane access if set on piers',
      sitePrep: 'Level piers or a slab, plus utility connections',
    },
    relatedCategories: [
      '/prefab-shipping-container-homes/',
      '/shipping-container-homes-for-sale/',
      '/prefab-adu/',
      '/modular-homes-for-sale/',
    ],
    relatedGuides: [
      '/guides/how-much-do-shipping-container-homes-cost/',
      '/guides/shipping-container-permits-by-state/',
      '/guides/shipping-container-home-foundations/',
    ],
    featuredProducts: [
      'custom-20ft-shipping-container-house',
      'custom-20ft-shipping-container-home-with-water-tank',
      'high-quality-20ft-prefab-shipping-container-house',
      'fully-equipped-20ft-shipping-container-home',
      'custom-40ft-shipping-container-house',
      '40ft-ready-made-villa-design-container-house',
      '20ft-pre-assembled-container-home',
    ],
    faqs: [
      {
        question: 'What is the cheapest prefab home you sell?',
        answer:
          'Our lowest-priced container home starts at $4,049 for a 20ft model at the depot. Delivery, foundation, permits and utility hookups are not included in that price.',
      },
      {
        question: 'Why are container homes cheaper than site-built homes?',
        answer:
          'The steel container already provides the floor, walls and roof, and the fit-out happens in a shop, so there is far less labor and waiting on site.',
      },
    ],
  },
  {
    path: '/pre-built-cabins/',
    group: 'modified',
    navLabel: 'Pre-Built Cabins',
    h1: 'Pre-Built Cabins for Sale',
    title: 'Pre-Built Cabins for Sale | Container Cabins From $4,200', // 55 chars
    metaDescription:
      'Pre-built cabins made from steel shipping containers: insulated, wired and finished, then delivered ready to set on piers. Models from $4,200, sales only.', // 152 chars
    primaryKeyword: 'pre built cabins',
    keywordVolume: '2,400',
    keywordKd: '16',
    supportingKeywords: ['modular cabins', 'buy a prefab cabin', 'prefab cabin prices', 'affordable prefab cabins'],
    priceFrom: 4200,
    image: SITE_IMAGES.prodCabin,
    imageAlt: '20ft shipping container cabin with a glass door and timber cladding',
    kicker: 'Pre-Built Container Cabins',
    summary:
      'Pre-built cabins made from steel shipping containers, finished in our shop and delivered in one piece. Set one on piers for hunting land, a lake lot or guest quarters. Models from $4,200, sold outright.',
    overviewParagraphs: [
      'A pre-built cabin arrives finished: insulated, wired, lined inside and fitted with windows and a door. There is no kit to assemble and no framing crew to hire. Once it is set on piers, you connect power and water, or add an off-grid package.',
      'Sizes run from a 10ft sleeping cabin to a 20ft cabin with a bathroom and kitchenette, and a 1 bedroom cabin with a covered verandah. The steel shell will not rot, and it keeps out rodents and insects better than a timber cabin.',
    ],
    highlights: [
      { label: 'Arrives Finished', detail: 'No kit to assemble: insulation, lining, windows and wiring are done.' },
      { label: 'One-Day Set', detail: 'Placed on piers by crane or tilt-bed in a single visit.' },
      { label: 'Low Maintenance', detail: 'Steel shell resists rot, termites and rodents.' },
    ],
    specs: [
      specRow('10ft Sleeping Cabin', 'One-Trip Modified', '10', 4200),
      specRow('20ft Cozy Cabin', 'One-Trip Modified', '20', 7149),
      specRow('1 Bedroom Cabin with Verandah', 'One-Trip Modified', '40hc', 16929),
    ],
    deliveryInfo: {
      method: 'Tilt-bed or flatbed delivery, crane set onto piers',
      leadTime: '4 to 10 weeks for fabrication, plus delivery',
      clearanceRequired: 'A firm track to the site and room for the truck to turn',
      sitePrep: 'Level piers or blocks; power and water, or an off-grid package',
    },
    relatedCategories: [
      '/shipping-container-cabins/',
      '/tiny-house-container-homes/',
      '/affordable-prefab-homes/',
      '/prefab-adu/',
    ],
    relatedGuides: ['/guides/shipping-container-cost/', '/guides/shipping-container-permits-by-state/'],
    featuredProducts: [
      '10ft-accommodation-container',
      'custom-20ft-cozy-cabin-container-house',
      '1-bedroom-portable-cabin-with-verandah',
      '20ft-container-cabin',
    ],
    faqs: [
      {
        question: 'How much is a pre-built cabin?',
        answer:
          'Our container cabins start at $4,200 for a 10ft sleeping cabin, about $7,150 for a 20ft cabin and about $16,900 for a 1 bedroom cabin with a verandah. Delivery and piers are extra.',
      },
      {
        question: 'Do I need a foundation for a pre-built cabin?',
        answer:
          'A full slab is not needed. Most buyers use concrete piers or blocks at the corners and mid-points, set level so the doors open and close cleanly.',
      },
    ],
  },
  {
    path: '/prefab-sheds/',
    group: 'core',
    navLabel: 'Prefab Sheds',
    h1: 'Prefab Sheds Made from Steel Containers',
    title: 'Prefab Sheds for Sale | Steel Container Sheds From $1,350', // 56 chars
    metaDescription:
      'Prefab sheds built from steel shipping containers: 10ft and 20ft, roll-up or swing doors, lockable and weatherproof, delivered ready to use. From $1,350.', // 152 chars
    primaryKeyword: 'prefab shed',
    keywordVolume: '9,900',
    keywordKd: '9',
    supportingKeywords: [
      'pre built sheds',
      'metal shed',
      'heavy duty metal shed',
      'galvanized steel shed',
      'large storage shed for sale',
      'insulated storage shed for sale',
      'insulated sheds for sale',
      'backyard storage shed for sale',
      'cheap sheds for sale',
      'modern shed',
    ],
    priceFrom: 1350,
    image: SITE_IMAGES.catShed,
    imageAlt: 'Small steel container shed with its doors open in a backyard',
    kicker: 'Steel Prefab Sheds',
    summary:
      'A prefab shed made from a steel shipping container arrives in one piece, ready to lock and load the day it lands. Choose 10ft or 20ft with roll-up or swing doors, sold outright from $1,350.',
    overviewParagraphs: [
      'Most prefab sheds are timber or thin sheet metal on a light frame. A container shed is a welded Corten steel box with a hardwood or plywood floor, so it carries heavy tools, mowers and equipment, and stands up to wind, snow and break-in attempts.',
      'There is nothing to assemble. We set the shed on level ground with a tilt-bed truck, and it is ready to use. Add a roll-up door for easy everyday access, shelving or insulation if you plan to work inside.',
    ],
    highlights: [
      { label: 'No Assembly', detail: 'Delivered in one piece and ready to use the same day.' },
      { label: 'Heavy-Duty Steel', detail: 'Welded Corten steel walls and a hardwood or plywood floor.' },
      { label: 'Roll-Up or Swing Doors', detail: 'Pick the door style that suits your yard and daily use.' },
    ],
    specs: [
      specRow('10ft Shed with Roll-Up Door', 'Wind & Watertight', '10', 1350),
      specRow('20ft Shed with Roll-Up Side Doors', 'Wind & Watertight', '20', 1530),
      specRow('10ft Finished Container Shed', 'One-Trip Modified', '10', 4950),
      specRow('20ft Finished Container Shed', 'One-Trip Modified', '20', 6350),
    ],
    deliveryInfo: {
      method: 'Tilt-bed rollback truck for ground-level placement',
      leadTime: '2 to 6 business days for stock units; 3 to 6 weeks for finished sheds',
      clearanceRequired: '40 ft straight-line clearance for 10ft; 60 ft for 20ft',
      sitePrep: 'Level gravel, pavers or blocks under each corner',
    },
    relatedCategories: [
      '/shipping-container-sheds/',
      '/storage-containers-for-sale/',
      '/metal-storage-buildings/',
      '/10ft-shipping-containers-for-sale/',
    ],
    relatedGuides: ['/guides/shipping-container-sizes/', '/guides/shipping-container-delivery-and-site-prep/', '/guides/10-x-10-storage-shed-for-sale/'],
    featuredProducts: [
      '10ft-shipping-container-with-end-roll-up-door',
      '10-hc-used-container-with-rollup-door',
      '20ft-shipping-container-with-roll-up-side-doors',
      '10ft-shipping-container-with-roll-up-door',
      '10ft-container-shed',
      '20ft-container-shed',
    ],
    faqs: [
      {
        question: 'Is a container shed better than a metal kit shed?',
        answer:
          'A container shed is heavier, stronger and more secure, and it needs no assembly. A kit shed costs less to ship and can be built in tight spots a truck cannot reach.',
      },
      {
        question: 'Do I need a permit for a prefab shed?',
        answer:
          'Many areas let you place a small accessory shed without a permit, but limits on size and placement vary. Check with your local building department first.',
      },
    ],
  },
  {
    path: '/metal-storage-buildings/',
    group: 'core',
    navLabel: 'Metal Storage Buildings',
    h1: 'Metal Storage Buildings: Portable Steel Containers',
    title: 'Metal Storage Buildings | Portable Steel From $1,261', // 51 chars
    metaDescription:
      'Metal storage buildings that arrive in one piece: portable steel containers in 10ft, 20ft and 40ft, no assembly or slab needed. From $1,261, sales only.', // 151 chars
    primaryKeyword: 'metal storage buildings',
    keywordVolume: '27,100',
    keywordKd: '0',
    supportingKeywords: ['portable storage buildings', 'galvanized steel storage container', 'new storage container for sale'],
    priceFrom: 1261,
    image: SITE_IMAGES.heroMetalStorage,
    imageAlt: 'Row of grey steel storage units with roll-up shutter doors on a gravel pad',
    kicker: 'Portable Steel Buildings',
    summary:
      'Our metal storage buildings are portable steel containers that arrive in one piece, with no kit to bolt together and no slab to pour. Sizes run from 10ft to 40ft, sold outright from $1,261.',
    overviewParagraphs: [
      'A steel building kit needs a concrete slab, a crew and days of assembly. A container is a finished metal storage building: weld-sealed walls, a floor rated for forklifts and lockable cargo doors. It is set on level ground in one visit and can be moved again later.',
      'Use one for farm equipment, business stock, jobsite tools or household overflow. Choose 10ft for tight spaces, 20ft for most homes and small businesses, or 40ft for vehicles and bulk storage. If you need a large clear-span building such as a 30x40 steel kit, that is a different product; for a ready-made, lockable building, browse the units below.',
    ],
    highlights: [
      { label: 'No Assembly or Slab', detail: 'Arrives finished and sits on gravel, blocks or pavement.' },
      { label: 'Portable', detail: 'Can be picked up and moved to a new site later.' },
      { label: 'Secure Steel', detail: 'Corten steel walls and lockbox-ready doors.' },
    ],
    specs: [
      specRow('20ft Standard Storage Building', 'Wind & Watertight', '20', 1261),
      specRow('10ft Storage Building', 'Wind & Watertight', '10', 1950),
      specRow('40ft Storage Building', 'Wind & Watertight', '40', 2900),
    ],
    deliveryInfo: {
      method: 'Tilt-bed rollback truck for ground-level placement',
      leadTime: '2 to 6 business days from cleared order',
      clearanceRequired: '60 ft straight-line clearance for 20ft; 100 ft for 40ft tilt-bed',
      sitePrep: 'Level gravel, concrete blocks or a slab; keep the doors facing clear ground',
    },
    relatedCategories: [
      '/storage-containers-for-sale/',
      '/prefab-sheds/',
      '/used-shipping-containers-for-sale/',
      '/40ft-shipping-containers-for-sale/',
    ],
    relatedGuides: [
      '/guides/shipping-container-sizes/',
      '/guides/shipping-container-cost/',
      '/guides/shipping-container-delivery-and-site-prep/',
    ],
    featuredProducts: [
      '20ft-standard-storage-container',
      '10ft-storage-container',
      '20ft-storage-container',
      '40ft-storage-container',
      '12-small-cubic-shipping-container',
      '40ft-storage-container-with-roll-up-side-doors',
    ],
    faqs: [
      {
        question: 'Is a container cheaper than a metal building kit?',
        answer:
          'For storage under about 320 square feet, usually yes. A container needs no slab and no assembly labor, so the delivered price is often lower than a kit plus foundation.',
      },
      {
        question: 'Can I move a metal storage building later?',
        answer:
          'Yes. A container can be loaded back onto a tilt-bed truck and set at a new site, as long as it is empty and the ground is clear.',
      },
    ],
  },
];
