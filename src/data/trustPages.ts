import { TrustPageData } from '../types/seo';

export const TRUST_PAGES: TrustPageData[] = [
  {
    path: '/get-a-quote/',
    navLabel: 'Get a Quote',
    h1: 'Request a Delivered Container Quote',
    title: 'Get a Delivered Shipping Container Quote | Steelridge', // 56 chars
    metaDescription:
      'Get an itemized direct-sale quote for new, used, or modified shipping containers and container homes delivered to your US ZIP code.', // 134 chars
    kicker: 'Direct Sales & Dispatch Desk',
    summary:
      'Configure your container size, grade, or residential home build below to receive an instant delivered estimate and lock current depot stock. Direct sales only—no rentals.',
    sections: [],
  },
  {
    path: '/delivery/',
    navLabel: 'Delivery & Offload',
    h1: 'Nationwide Shipping Container Delivery & Site Prep',
    title: 'Shipping Container Delivery & Tilt-Bed Offload | Steelridge', // 59 chars
    metaDescription:
      'Learn how our hydraulic tilt-bed trucks and crane partners deliver 10ft, 20ft, and 40ft containers safely across all 48 contiguous states.', // 138 chars
    kicker: 'Direct Dispatch from Houston',
    summary:
      'From 20ft rollback drops onto residential driveways to scheduled 45-ton crane sets for multi-module container homes, our logistics team coordinates every mile from yard to pad.',
    sections: [
      {
        heading: 'Hydraulic Tilt-Bed Rollback Delivery (Standard Units)',
        paragraphs: [
          'For 10ft, 20ft, and 40ft storage containers, our rollback tilt-bed trailers allow a single driver to back into position, tilt the bed cleanly to the ground, and pull slowly forward until the container rests directly on your gravel pad or concrete blocks.',
        ],
        bullets: [
          '20ft container straight-line clearance: 60 ft approach · 12 ft width · 14 ft overhead',
          '40ft container straight-line clearance: 100–110 ft approach · 12–14 ft width · 14\'6" overhead',
          'Confirm door orientation (cab-facing vs. rear-facing) prior to depot loading',
        ],
      },
      {
        heading: 'Step-Deck Flatbed + Crane Set (Container Homes)',
        paragraphs: [
          'Turnkey modified container homes ship on air-ride step-deck trailers to protect interior tile, glazing, and cabinetry. Our dispatch coordinator aligns a certified local crane rig to lift modules onto your engineered concrete piers.',
        ],
      },
    ],
  },
  {
    path: '/financing/',
    navLabel: 'Financing',
    h1: 'Shipping Container & Container Home Financing',
    title: 'Shipping Container & Home Financing Options | Steelridge', // 57 chars
    metaDescription:
      'Flexible purchase financing for commercial Conex fleets, modified container offices, and turnkey residential shipping container homes.', // 133 chars
    kicker: 'Purchase Financing · Ownership Only',
    summary:
      'Own your container asset from day one instead of burning capital on indefinite monthly rental invoices. Commercial equipment loans and residential container home financing available.',
    sections: [
      {
        heading: 'Commercial Equipment Financing (Containers & Barns)',
        paragraphs: [
          'Businesses, farms, and contractors purchasing $5,000 to $250,000+ in steel containers, modified offices, or container barns can spread payments over 24 to 60 fixed monthly installments with zero prepayment penalties.',
        ],
      },
      {
        heading: 'Residential Container Home Construction Loans',
        paragraphs: [
          'Turnkey shipping container homes built to IRC residential standards and anchored to permanent concrete pier or stem-wall foundations qualify for chattel and construction-to-permanent mortgage programs through our partner lenders.',
        ],
      },
    ],
  },
  {
    path: '/about/',
    navLabel: 'About Us',
    h1: 'About Steelridge Containers',
    title: 'About Steelridge Containers | Houston Yard & Fab Shop', // 55 chars
    metaDescription:
      'Steelridge Containers supplies inspected new one-trip, used WWT, modified workshops, and turnkey container homes from our Houston, TX yard to all lower 48 states.', // 140 chars
    kicker: 'Houston, TX Yard · Direct Sales',
    summary:
      'Founded to bring transparent direct pricing and honest structural inspections to the American steel container market—operating strictly as an outright sales and fabrication supplier.',
    sections: [
      {
        heading: 'Built on Yard-Level Inspection Discipline',
        paragraphs: [
          'Too many online container brokers list phantom inventory they have never walked. Steelridge ships from its own yard in Houston, TX and operates dedicated structural welding bays for modified workshops and residential container builds.',
        ],
      },
      {
        heading: 'Why We Only Sell (Never Rent)',
        paragraphs: [
          'By focusing exclusively on container sales and permanent custom fabrication, we allocate our cleanest one-trip and WWT inventory directly to buyers—without keeping worn-out rental fleet boxes in circulation.',
        ],
      },
    ],
  },
  {
    path: '/contact/',
    navLabel: 'Contact',
    h1: 'Contact Steelridge Sales & Dispatch',
    title: 'Contact Steelridge Containers | US Sales & Dispatch', // 53 chars
    metaDescription:
      'Reach our US container sales specialists and dispatch desk for inventory checks, site clearance questions, and custom build quotes.', // 139 chars
    kicker: 'US Sales & Logistics Support',
    summary:
      'Speak directly with a sales specialist regarding current stock, driveway access measurements, or architectural home blueprints.',
    sections: [
      {
        heading: 'National Sales & Fabrication Headquarters',
        paragraphs: [
          'Sales Desk Hours: Monday–Friday 7:00 AM – 6:00 PM Central Time · Saturday 8:00 AM – 1:00 PM Central Time. Direct Dispatch Line: (240) 943-0823 · Address: 1734 Elmview Drive, Houston, TX 77080 · Email: sales@steelridgecontainer.org.',
        ],
      },
    ],
  },
  {
    path: '/faq/',
    navLabel: 'FAQ',
    h1: 'Frequently Asked Questions',
    title: 'Shipping Container Sales FAQ | Steelridge Containers', // 54 chars
    metaDescription:
      'Answers on buying new vs used shipping containers, Wind & Watertight guarantees, tilt-bed driveway clearance, permits, and home builds.', // 136 chars
    kicker: 'Buyer Answers',
    summary:
      'Straight answers on container grades, sales-only ownership, site preparation, and container home engineering.',
    sections: [
      {
        heading: 'Purchasing & Ownership',
        paragraphs: [
          'We strictly sell new, used, and modified shipping containers—we do not offer short-term rentals or moving pods. Full title and bill of sale transfer to you upon cleared payment.',
        ],
      },
      {
        heading: 'Inspection & Wind & Watertight Guarantee',
        paragraphs: [
          'Every used Wind & Watertight unit is dark-room inspected prior to leaving our depot. Upon tilt-bed arrival, inspect the interior and gaskets with the driver before signing the Proof of Delivery.',
        ],
      },
    ],
  },
  {
    path: '/privacy-policy/',
    navLabel: 'Privacy Policy',
    h1: 'Privacy Policy',
    title: 'Privacy Policy | Steelridge Containers', // 41 chars
    metaDescription:
      'How Steelridge Containers collects, protects, and uses customer quote, delivery address, and contact information.', // 115 chars
    kicker: 'Legal & Data Stewardship',
    summary:
      'We collect only the site, contact, and delivery details required to quote, fabricate, and dispatch your shipping container order safely.',
    sections: [
      {
        heading: 'Information We Collect',
        paragraphs: [
          'When you request a delivered quote or schedule a site audit, we collect your name, phone number, email address, delivery ZIP/street address, and site access notes solely to coordinate depot stock and trucking dispatch.',
        ],
      },
      {
        heading: 'No Third-Party Data Brokering',
        paragraphs: [
          'Steelridge Containers never sells or rents customer contact records to third-party lead aggregators.',
        ],
      },
    ],
  },
  {
    path: '/terms/',
    navLabel: 'Terms of Sale',
    h1: 'Terms and Conditions of Sale',
    title: 'Terms & Conditions of Sale | Steelridge Containers', // 51 chars
    metaDescription:
      'Standard terms of sale, site readiness obligations, delivery scheduling, and structural warranties for Steelridge Containers.', // 126 chars
    kicker: 'Commercial Terms',
    summary:
      'Clear buyer and seller obligations governing container sales, depot pickups, tilt-bed site clearance, and custom fabrication milestones.',
    sections: [
      {
        heading: 'Site Readiness & Delivery Access',
        paragraphs: [
          'Buyers are responsible for confirming adequate straight-line truck clearance, compacted dry ground conditions, and unobstructed overhead wires before scheduled dispatch. Wait-time or failed-drop fees apply only if site access differs materially from approved pre-delivery specs.',
        ],
      },
    ],
  },
  {
    path: '/shipping-returns/',
    navLabel: 'Shipping & Returns',
    h1: 'Shipping, Returns & Warranty Policy',
    title: 'Shipping & Returns Policy | Steelridge Containers', // 50 chars
    metaDescription:
      'Delivery inspection, cancellation, return and restocking terms, refunds and warranty claims for Steelridge Containers shipping container sales.', // 143 chars
    kicker: 'Delivery Guarantee',
    summary:
      'Every standard used and one-trip container is backed by our on-site offload inspection and a structural weather-tightness warranty. The terms below explain cancellations, returns, refunds and warranty claims.',
    sections: [
      {
        heading: 'On-Site Delivery Inspection & Refusal Right',
        paragraphs: [
          'You have the right to step inside and inspect your container upon arrival before signing the delivery receipt. If a unit arrives with unapproved roof leaks or structural frame damage, notify dispatch immediately for an immediate yard replacement at zero re-delivery fee.',
          'Report any transit damage not noted on the delivery receipt within 48 hours of delivery, with photos and your order number.',
        ],
      },
      {
        heading: 'Payment Methods',
        paragraphs: [
          'We accept bank wire / ACH, Zelle and cryptocurrency. After you place an order we email you the payment details within one business day. Your order is confirmed once payment is received, and we then schedule delivery. We never ask for payment details by phone or text, and we only send them from sales@steelridgecontainer.org.',
        ],
      },
      {
        heading: 'Sales Tax Policy',
        paragraphs: [
          'Prices shown on the site do not include sales tax. Tax is calculated from your delivery ZIP code and added to the payment details we email you after you place your order.',
        ],
        bullets: [
          'Texas residents: 6.25% state sales tax plus local district taxes (these vary by county and city) are added to your order.',
          'Out-of-state customers: sales tax is collected based on the delivery address state rate. If you provide a valid resale certificate, you may be exempt from sales tax.',
          'Modified homes and custom units: subject to sales tax unless exempt under specific local regulations for residential property.',
        ],
      },
      {
        heading: 'Cancellation Policy',
        paragraphs: [],
        bullets: [
          'Standard containers: an order may be cancelled without penalty before dispatch. Once the tilt-bed truck is en route, a $250 cancellation fee applies.',
          'Custom home modules (built to order): cancellation is allowed within 72 hours of final design approval. After fabrication begins, deposits are non-refundable.',
        ],
      },
      {
        heading: 'Returns & Restocking Fees',
        paragraphs: [],
        bullets: [
          'Standard containers are sold as inspected. Returns for change of mind are not accepted unless pre-approved by us in writing. If approved, a 20% restocking fee applies, plus customer-paid return freight.',
          'Modified units and container homes are non-returnable once fabrication starts. Defects are covered under the warranty below.',
        ],
      },
      {
        heading: 'Return Shipping',
        paragraphs: [],
        bullets: [
          'Defective or damaged items: Steelridge Containers pays return freight.',
          'Change-of-mind returns we have approved: the customer pays return freight. Freight for a 40ft container can exceed $1,500.',
        ],
      },
      {
        heading: 'Refunds',
        paragraphs: [
          'Refunds are issued within 10 business days of return approval. Refunds exclude the original delivery charge unless the error was ours.',
        ],
      },
      {
        heading: '5-Year Structural Wind & Watertight Warranty',
        paragraphs: [
          'All Wind & Watertight used containers carry a 5-year structural weather-tightness warranty against roof and wall corrosion leaks; One-Trip new units carry a 10-year structural warranty.',
          'Modified units are also covered for structural welds, weatherproofing (roof and seals) and workmanship defects.',
        ],
      },
      {
        heading: 'How to Make a Claim',
        paragraphs: [
          'Email photos or video and your order number to sales@steelridgecontainer.org. Report delivery damage and workmanship defects within 30 days of delivery. Warranty claims for weather-tightness can be made at any time during the warranty term. We respond within 48 hours and will offer a repair, replacement or credit.',
        ],
      },
    ],
  },
];

export const TRUST_BY_PATH: Record<string, TrustPageData> = Object.fromEntries(
  TRUST_PAGES.map((p) => [p.path, p]),
);
