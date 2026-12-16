import { GuidePageData } from '../../types/seo';
import { DELIVERY_RATES, US_STATES } from '../deliveryRates';
import { SIZES } from '../sizes';
import { img, price } from './helpers';

const TEN = '10-foot-shipping-container-for-sale';
const HC = '40ft-high-cube-shipping-container';
const delivery = (code: string) => (DELIVERY_RATES[code] === 0 ? 'Free' : `$${DELIVERY_RATES[code].toLocaleString('en-US')}`);

export const GUIDES_GROUP_8: GuidePageData[] = [
  // ------------------------------------------------------------------ 18. 10 FOOT FOR SALE
  {
    slug: TEN,
    path: `/guides/${TEN}/`,
    category: 'buying-delivery',
    navLabel: '10 Foot Container for Sale',
    h1: '10 Foot Shipping Container for Sale: Prices, Size and How to Buy',
    title: '10 Foot Shipping Container for Sale: Prices & Free Quote',
    metaDescription:
      'Looking for a 10 foot shipping container for sale? See current prices, the real inside size, delivery cost by state and how to get a free quote.',
    primaryKeyword: '10 foot shipping container for sale',
    keywordMetrics: '320 / KD 0',
    supportingKeywords: ['10 x 10 shipping container', '10x10 shipping container for sale'],
    publishedDate: '2026-12-14',
    updatedDate: '2026-12-14',
    summary: `A 10 foot shipping container for sale is the smallest standard steel container, small enough for a backyard or a tight job site. This guide shows what a 10ft container measures, what it costs today, what delivery adds by state, what a 10 x 10 container really means, and how to get a free quote.`,
    heroImage: img(TEN, 'hero', 'Blue corrugated steel storage container standing on a smooth floor in front of roller doors'),
    keyTakeaways: [
      `A 10ft container is 10 feet long and 8 feet wide outside, with about 560 cubic feet inside. It is the easiest container to place on a small lot.`,
      `A used 10ft starts at ${price('10ft-used-shipping-container')} and a one-trip 10ft at ${price('10ft-one-trip-shipping-container')}. A ready-made 10ft storage container starts at ${price('10ft-storage-container')}.`,
      `A 10 x 10 shipping container usually means a 10ft container on a 10 by 10 pad. The box itself is 10 feet by 8 feet.`,
      `Delivery is priced by state and is free to Texas. Request a free delivered quote with your ZIP code and we reply with your exact total.`,
    ],
    sections: [
      {
        heading: `10 foot shipping container for sale: what you are buying`,
        paragraphs: [
          `People who search for a 10 foot shipping container for sale usually have a small space and a clear job: a lockable store for tools, a garden or yard shed, a small workshop or a secure box for a job site. A 10ft container is about half the length of the common 20ft, so it fits where a bigger box cannot, and it still gives you steel walls, a locking door and a floor off the ground.`,
          `Every 10 foot container for sale in the US follows the same footprint, so the numbers below apply to every grade. If you are still choosing a size, the [container size guide](/guides/shipping-container-sizes/) compares them all, and our [small shipping containers for sale](/10ft-shipping-containers-for-sale/) page lists every 10ft option.`,
        ],
        table: {
          caption: `Standard 10ft shipping container dimensions`,
          headers: ['Measure', '10ft standard'],
          rows: [
            ['Outside length × width × height', SIZES['10'].extDimensions],
            ['Inside length × width × height', SIZES['10'].intDimensions],
            ['Door opening (width × height)', SIZES['10'].doorOpening],
            ['Inside volume', SIZES['10'].cubicVolume],
            ['Empty weight', SIZES['10'].tareWeight],
            ['Maximum payload', SIZES['10'].maxPayload],
          ],
        },
      },
      {
        heading: `What does a 10 x 10 shipping container really mean?`,
        paragraphs: [
          `Many buyers search for a 10 x 10 shipping container because they picture a square room, like a 10 by 10 storage unit. A real shipping container is not square. The 10ft model is 10 feet long and 8 feet wide, so it gives you about 80 square feet of floor. Inside, the usable space is slightly smaller: about 9 feet 3 inches long and 7 feet 8 inches wide.`,
          `The 10 by 10 figure is still useful for planning. Allow a level pad of at least 10 by 10 feet, and more if you want room to open the door and walk around the box. If you need more floor than 80 square feet, a [20ft container](/guides/20-foot-shipping-container-for-sale/) doubles the length.`,
        ],
        image: img(TEN, '1', `Green steel storage shed with open doors and garden tools on a backyard lawn`, `A 10ft container fits the same backyard spot as a garden shed, but it is steel and lockable.`),
        quoteAfter: true,
      },
      {
        heading: `10ft shipping container for sale: current starting prices`,
        paragraphs: [
          `These are the current starting prices for the 10 foot containers we sell. They are the price of the container itself. Delivery is priced separately by state, as the next section shows. For how a full price is built, see the [shipping container cost guide](/guides/shipping-container-cost/).`,
        ],
        table: {
          caption: `10ft container starting prices`,
          headers: ['Model', 'Type', 'Starting price'],
          rows: [
            ['[10ft used container](/products/10ft-used-shipping-container/)', 'Wind and watertight', price('10ft-used-shipping-container')],
            ['[10ft one-trip container](/products/10ft-one-trip-shipping-container/)', 'One-trip (new)', price('10ft-one-trip-shipping-container')],
            ['[10ft storage container](/products/10ft-storage-container/)', 'Storage ready', price('10ft-storage-container')],
            ['[10ft container shed](/products/10ft-container-shed/)', 'Shed style', price('10ft-container-shed')],
          ],
        },
      },
      {
        heading: `How much does delivery add to a 10ft container?`,
        paragraphs: [
          `A 10 foot container is delivered from our Houston, TX yard, and the delivery price depends on your state. Delivery is free to Texas addresses. These are examples of the delivery price per container:`,
        ],
        table: {
          caption: `Example delivery prices per container`,
          headers: ['Delivery state', 'Delivery price'],
          rows: ['TX', 'OK', 'GA', 'IL', 'NY', 'CA'].map((c) => [US_STATES[c], delivery(c)]),
        },
      },
      {
        heading: `Which 10ft container should you choose?`,
        paragraphs: [`The type decides the price, so match it to the job:`],
        bulletPoints: [
          `**Used (wind and watertight):** the lowest price and the best value for plain storage. Expect dents and surface rust. See current [used shipping containers for sale](/used-shipping-containers-for-sale/).`,
          `**One-trip (new):** carried one load and looks almost new. Choose it for a workshop, studio or anywhere a clean finish matters. Browse [new shipping containers for sale](/new-shipping-containers-for-sale/).`,
          `**Storage or shed style:** ready for tools and equipment. See all [storage containers for sale](/storage-containers-for-sale/).`,
        ],
      },
      {
        heading: `Is your site ready for a 10ft container?`,
        paragraphs: [
          `A 10ft is the easiest container to deliver, but the truck still needs a clear route and the box needs firm, level, well-drained ground. Before delivery day, check the access width, overhead branches and wires, and the space to tilt and slide the box off. The [delivery and site prep guide](/guides/shipping-container-delivery-and-site-prep/) has the full checklist.`,
        ],
        image: img(TEN, '2', `Padlock on the latch of a teal steel container door`, `Lockable steel doors make even the smallest container a secure store.`),
      },
      {
        heading: `How to buy a 10ft container with a free quote`,
        paragraphs: [`You can buy a 10 foot shipping container from our site without a phone call. The steps are short:`],
        bulletPoints: [
          `**Pick your container** from the table above or from our [10ft container category](/10ft-shipping-containers-for-sale/).`,
          `**Request your free quote** with the button on this page or on the product page. Tell us your delivery ZIP code and how many you need.`,
          `**We reply with your delivered total,** usually within one business day: the container price, the delivery cost for your ZIP code and sales tax.`,
          `**Approve the quote and pay** by bank wire / ACH, Zelle or cryptocurrency. We schedule delivery as soon as payment is received.`,
        ],
        quoteAfter: true,
      },
      {
        heading: `What to check before you pay`,
        paragraphs: [
          `Whichever 10ft container you choose, confirm the type, the size and the condition in writing before you pay. Ask for photos of the exact unit and read the door plate. The [used container checklist](/guides/buying-a-used-shipping-container-checklist/) walks through every check, and the [grades guide](/guides/shipping-container-grades-explained/) explains each label. Our containers also come with a delivery inspection right and a structural weather-tightness warranty, set out on the [shipping and returns page](/shipping-returns/).`,
        ],
      },
      {
        heading: `What can you use a 10ft container for?`,
        paragraphs: [`A 10ft container suits small spaces and focused jobs:`],
        bulletPoints: [
          `**Tool and equipment storage** at home, on a farm or on a job site.`,
          `**A garden or yard shed** that is stronger than timber or plastic.`,
          `**A small workshop, studio or hobby room** once you add insulation and power.`,
          `**Seasonal storage** for stock, decorations or sports gear.`,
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
    featuredProducts: ['10ft-used-shipping-container', '10ft-one-trip-shipping-container', '10ft-storage-container', '10ft-container-shed'],
    leadModel: '10ft shipping container',
    faqs: [
      {
        question: `How much does a 10 foot shipping container cost?`,
        answer: `A 10 foot shipping container starts at ${price('10ft-used-shipping-container')} for a used unit and ${price('10ft-one-trip-shipping-container')} for one-trip. A ready-made 10ft storage container starts at ${price('10ft-storage-container')}. Delivery is extra and priced by state.`,
      },
      {
        question: `What size is a 10 x 10 shipping container?`,
        answer: `A 10ft container is 10 feet long and 8 feet wide outside, about 9 feet 3 inches by 7 feet 8 inches inside. People call it a 10 x 10 because it needs a pad of about 10 by 10 feet.`,
      },
      {
        question: `How much does it cost to deliver a 10ft container?`,
        answer: `Delivery is priced by state from our Houston, TX yard. It is free to Texas, ${delivery('OK')} to Oklahoma, ${delivery('GA')} to Georgia and ${delivery('CA')} to California.`,
      },
      {
        question: `Can I buy a 10ft shipping container online?`,
        answer: `Yes. Request a free quote on the product page or with the quote form on this page. We reply with your delivered total, usually within one business day, and schedule delivery once you approve it and payment is received.`,
      },
      {
        question: `How much space do I need for a 10ft container?`,
        answer: `Plan a firm, level pad of at least 10 by 10 feet, plus room for the truck to reach the spot and for you to open the door. Check the access route before delivery day.`,
      },
    ],
    relatedCategories: ['/10ft-shipping-containers-for-sale/', '/used-shipping-containers-for-sale/', '/storage-containers-for-sale/', '/shipping-containers-for-sale/'],
    relatedGuides: ['/guides/20-foot-shipping-container-for-sale/', '/guides/shipping-container-sizes/', '/guides/shipping-container-delivery-and-site-prep/'],
  },

  // ------------------------------------------------------------------ 19. 40FT HIGH CUBE
  {
    slug: HC,
    path: `/guides/${HC}/`,
    category: 'buying-delivery',
    navLabel: '40ft High Cube Container',
    h1: '40ft High Cube Shipping Container: Prices, Size and How to Buy',
    title: '40ft High Cube Shipping Container: Prices & Free Quote',
    metaDescription:
      'Buying a 40ft high cube shipping container? See used and one-trip prices, the extra height and space, delivery cost by state and how to get a free quote.',
    primaryKeyword: '40ft high cube shipping container',
    keywordMetrics: '590 / KD 1',
    supportingKeywords: ['40 foot high cube shipping container', '40ft hc shipping container for sale'],
    publishedDate: '2026-12-14',
    updatedDate: '2026-12-14',
    summary: `A 40ft high cube shipping container is the tallest standard container you can buy, with a full extra foot of headroom over a standard 40ft. This guide shows its exact size, what used and one-trip high cubes cost today, what delivery adds by state, when the extra height is worth paying for, and how to get a free quote.`,
    heroImage: img(HC, 'hero', 'Tall stacks of teal and red shipping container doors seen from ground level looking up at the sky'),
    keyTakeaways: [
      `A 40 foot high cube is 9 feet 6 inches tall outside, one foot taller than a standard 40ft, and holds about 2,700 cubic feet.`,
      `A used 40ft high cube starts at ${price('40ft-high-cube-used-shipping-container')} and a one-trip 40ft high cube at ${price('40ft-high-cube-one-trip-shipping-container')}.`,
      `The extra foot matters most for offices, homes and tall stock, because insulation and flooring use up headroom.`,
      `Delivery is priced by state and is free to Texas. Request a free delivered quote with your ZIP code and we reply with your exact total.`,
    ],
    sections: [
      {
        heading: `40ft high cube shipping container: what you are buying`,
        paragraphs: [
          `When buyers search for a 40ft high cube shipping container they want one thing: more room. A high cube, often written HC, has the same 40 foot length and 8 foot width as a standard container but stands a foot taller. That extra height gives you about 310 more cubic feet and a ceiling that feels much less cramped once you add insulation, flooring and wiring.`,
          `A 40ft high cube is the container most often chosen for container homes, offices and workshops, and it is also the most common long container on ships, so used units are easy to find. Compare every size in the [container size guide](/guides/shipping-container-sizes/).`,
        ],
        table: {
          caption: `40ft standard and 40ft high cube dimensions`,
          headers: ['Measure', '40ft standard', '40ft high cube'],
          rows: [
            ['Outside length × width × height', SIZES['40'].extDimensions, SIZES['40hc'].extDimensions],
            ['Inside length × width × height', SIZES['40'].intDimensions, SIZES['40hc'].intDimensions],
            ['Door opening (width × height)', SIZES['40'].doorOpening, SIZES['40hc'].doorOpening],
            ['Inside volume', SIZES['40'].cubicVolume, SIZES['40hc'].cubicVolume],
            ['Empty weight', SIZES['40'].tareWeight, SIZES['40hc'].tareWeight],
          ],
        },
      },
      {
        heading: `40 foot high cube shipping container prices`,
        paragraphs: [
          `These are the current starting prices for the 40 foot high cube containers we sell. They are the price of the container itself, before delivery and sales tax. For how a full price is built, see the [shipping container cost guide](/guides/shipping-container-cost/).`,
        ],
        table: {
          caption: `40ft high cube starting prices`,
          headers: ['Model', 'Grade', 'Starting price'],
          rows: [
            ['[40ft high cube used container](/products/40ft-high-cube-used-shipping-container/)', 'Used, extra height', price('40ft-high-cube-used-shipping-container')],
            ['[40ft high cube one-trip container](/products/40ft-high-cube-one-trip-shipping-container/)', 'One-trip (new), extra height', price('40ft-high-cube-one-trip-shipping-container')],
            ['[40ft used container](/products/40ft-used-shipping-container/)', 'Standard height, used', price('40ft-used-shipping-container')],
            ['[40ft one-trip container](/products/40ft-one-trip-shipping-container/)', 'Standard height, one-trip', price('40ft-one-trip-shipping-container')],
          ],
        },
        quoteAfter: true,
      },
      {
        heading: `Is a 40ft high cube worth the extra cost?`,
        paragraphs: [
          `A high cube costs a little more than a standard 40ft, so the real question is whether you will use the height. Choose a high cube if:`,
        ],
        bulletPoints: [
          `**You will insulate and finish the inside.** Wall insulation, a ceiling and a floor can take 6 to 8 inches of height. The extra foot keeps the room comfortable.`,
          `**You will stack or store tall items.** Pallets, machinery and racking gain a full layer.`,
          `**It will be an office, workshop or home.** Most container home plans start from a 40ft high cube.`,
        ],
        image: img(HC, '1', `Stacked white, grey and dark shipping containers in rows at a container depot`, `Standard and high cube 40ft containers share a footprint, so a high cube fits the same pad.`),
      },
      {
        heading: `Standard 40ft or high cube?`,
        paragraphs: [
          `For plain storage on your own land, a standard 40ft is usually enough and costs less. For anything you will live or work in, or for tall goods, choose the high cube. The 40ft footprint is identical, so the delivery truck, the pad and the site needs are the same. If you want to compare, read the [40ft container guide](/guides/40-foot-shipping-container-for-sale/), or see our [40ft high cube containers for sale](/40ft-high-cube-shipping-containers-for-sale/) page.`,
          `Need a smaller high cube? A [20ft high cube](/products/20ft-high-cube-shipping-container/) gives you the same extra headroom in a shorter box.`,
        ],
      },
      {
        heading: `How much does delivery add to a 40ft high cube?`,
        paragraphs: [
          `A 40ft high cube is delivered on a tilt-bed truck from our Houston, TX yard, and the delivery price depends on your state. Delivery is free to Texas addresses. These are examples of the delivery price per container:`,
        ],
        table: {
          caption: `Example delivery prices per container`,
          headers: ['Delivery state', 'Delivery price'],
          rows: ['TX', 'OK', 'GA', 'IL', 'NY', 'CA'].map((c) => [US_STATES[c], delivery(c)]),
        },
      },
      {
        heading: `Is your site ready for a 40ft high cube?`,
        paragraphs: [
          `A 40ft high cube needs a long, straight approach and extra overhead clearance, because the box stands 9 feet 6 inches tall on the truck. Walk the route and check driveway width, low branches, wires and the turning radius. The pad should be firm, level and well drained. The [delivery and site prep guide](/guides/shipping-container-delivery-and-site-prep/) has the full checklist.`,
        ],
        image: img(HC, '2', `Yellow steel shipping container with its doors open against a blue sky`, `Check that the doors open, close and lock smoothly before you accept delivery.`),
      },
      {
        heading: `How to buy a 40ft high cube with a free quote`,
        paragraphs: [`You can buy a 40ft high cube from our site without a phone call. The steps are short:`],
        bulletPoints: [
          `**Pick your container** from the table above or from our [40ft high cube category](/40ft-high-cube-shipping-containers-for-sale/).`,
          `**Request your free quote** with the button on this page or on the product page. Tell us your delivery ZIP code and how many you need.`,
          `**We reply with your delivered total,** usually within one business day: the container price, the delivery cost for your ZIP code and sales tax.`,
          `**Approve the quote and pay** by bank wire / ACH, Zelle or cryptocurrency. We schedule delivery as soon as payment is received.`,
        ],
        quoteAfter: true,
      },
      {
        heading: `What to check before you pay`,
        paragraphs: [
          `Confirm the grade, the height and the condition in writing before you pay, and ask for photos of the exact unit. Check the floor, the roof and the door seals. The [used container checklist](/guides/buying-a-used-shipping-container-checklist/) walks through every check, and the [one-trip vs used comparison](/guides/one-trip-vs-used-shipping-containers/) helps you pick the grade. Our containers include a delivery inspection right and a structural weather-tightness warranty, set out on the [shipping and returns page](/shipping-returns/).`,
        ],
      },
      {
        heading: `What do buyers use a 40ft high cube for?`,
        paragraphs: [`The height and length make it the most flexible container:`],
        bulletPoints: [
          `**A home or cabin:** see our [container homes for sale](/shipping-container-homes-for-sale/) and the [home plans guide](/guides/shipping-container-home-plans/).`,
          `**An office, shop or workshop** with a comfortable ceiling height.`,
          `**Large secure storage** for equipment, vehicles or tall stock.`,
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
    featuredProducts: ['40ft-high-cube-used-shipping-container', '40ft-high-cube-one-trip-shipping-container', '40ft-used-shipping-container', '20ft-high-cube-shipping-container'],
    leadModel: '40ft high cube shipping container',
    faqs: [
      {
        question: `How much does a 40ft high cube shipping container cost?`,
        answer: `A used 40ft high cube starts at ${price('40ft-high-cube-used-shipping-container')} and a one-trip 40ft high cube at ${price('40ft-high-cube-one-trip-shipping-container')}. Delivery is extra and priced by state.`,
      },
      {
        question: `How tall is a 40 foot high cube container?`,
        answer: `A 40ft high cube is 9 feet 6 inches tall outside and about 8 feet 10 inches inside, one foot taller than a standard 40ft container. It holds about 2,700 cubic feet.`,
      },
      {
        question: `What is the difference between a 40ft and a 40ft HC container?`,
        answer: `HC stands for high cube. It has the same length and width as a standard 40ft but is one foot taller, which adds about 310 cubic feet and more headroom.`,
      },
      {
        question: `Can I buy a 40ft high cube container online?`,
        answer: `Yes. Request a free quote on the product page or with the quote form on this page. We reply with your delivered total, usually within one business day, and schedule delivery once you approve it and payment is received.`,
      },
      {
        question: `How much does it cost to deliver a 40ft high cube?`,
        answer: `Delivery is priced by state from our Houston, TX yard. It is free to Texas, ${delivery('OK')} to Oklahoma, ${delivery('GA')} to Georgia and ${delivery('CA')} to California.`,
      },
    ],
    relatedCategories: ['/40ft-high-cube-shipping-containers-for-sale/', '/40ft-shipping-containers-for-sale/', '/new-shipping-containers-for-sale/', '/shipping-containers-for-sale/'],
    relatedGuides: ['/guides/40-foot-shipping-container-for-sale/', '/guides/shipping-container-sizes/', '/guides/53-foot-shipping-container-for-sale/'],
  },
];
