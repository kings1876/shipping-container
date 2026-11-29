# Shipping Container Sales Site (USA) – Site Taxonomy & Keyword Map

Market: United States (Google US, English). Business model: SELLING containers (new, used, modified). No rental.
Format per page: URL | Page type | H1 | Primary keyword (US monthly vol / KD) | Supporting keywords.
Volumes: OpenSEO / DataForSEO, Nov 2026. KD = keyword difficulty 0-100.
Per-keyword record: `keyword-research.csv`, synced to the page data on 2026-11-29 (one row per keyword; role PRIMARY / support / bank / excluded). Where this file and the CSV differ, the CSV and `src/data/*` are current.

## Build rules
- One primary keyword per page. Never target the same primary on two pages.
- Next.js/React, static-friendly, clean lowercase hyphenated URLs, max 3 levels deep.
- Every product page and category page: Product/Offer schema, price "from $X", size specs table, delivery info, quote/enquiry CTA.
- Every page: unique title (<=60 chars), meta description (<=155), one H1, breadcrumbs + BreadcrumbList schema.
- Internal linking: guides -> category pages -> product pages -> quote. Footer links to all category pages.
- Do NOT build pages for: rental/hire, container tracking, port/terminal, stock terms (navigational/irrelevant).

## 1. Homepage
/ | Home | Shipping Container Store: New, Used & Modified Containers | shipping container store (2,400 / 21) | none (the previous supports failed the rules). Retargeted 2026-11-29 so the home page no longer competes with the /shipping-containers-for-sale/ hub, which keeps "shipping containers for sale". Home links to the hub with that anchor.

## 2. Core category pages (money pages)
/shipping-containers-for-sale/ | Hub | Shipping Containers for Sale | shipping containers for sale (40,500 / 31) | (same as homepage – homepage targets "shipping container"/brand; hub owns the for-sale term. Home primary becomes: shipping container (60,500 / 37))
/used-shipping-containers-for-sale/ | Category | Used Shipping Containers for Sale | used shipping containers for sale (6,600 / 17) | used shipping containers (6,600 / 28), 2nd hand shipping containers for sale (6,600 / 14), cheap used shipping containers for sale (210 / 16), old shipping containers for sale (210 / 23), where to buy used shipping containers (170 / 28), used shipping containers near me (210 / 9)
/new-shipping-containers-for-sale/ | Category | New & One-Trip Shipping Containers for Sale | new shipping containers for sale (880 / 30) | one trip shipping containers for sale (170 / 16), cheap shipping containers for sale (320 / 27)
/20ft-shipping-containers-for-sale/ | Category | 20ft Shipping Containers for Sale | used 20 foot shipping containers (3,600 / 0) | used 20 foot shipping containers for sale (590 / 0), 20ft used shipping containers for sale (590 / 0), 20 shipping container for sale (390 / 2)
/40ft-shipping-containers-for-sale/ | Category | 40ft Shipping Containers for Sale | used 40 foot shipping containers for sale (320 / 0) | 40ft used shipping containers for sale (320 / 0), 40ft shipping containers for sale near me (480 / 0)
/40ft-high-cube-shipping-containers-for-sale/ | Category | 40ft High Cube Containers for Sale | 40ft high cube shipping container for sale (260 / 8) | high cube shipping container sizes (590 / 0)
/10ft-shipping-containers-for-sale/ | Category | 10ft & Small Shipping Containers for Sale | small shipping containers for sale (720 / 16) | 10 shipping containers for sale (260 / 0), 8x10 shipping containers for sale (170 / 0)
/side-door-shipping-containers/ | Category | Side Door Shipping Containers | side door shipping containers for sale (170 / 0) | open side containers
/wooden-shipping-containers-for-sale/ | Category (optional, low priority) | Wooden Shipping Containers | wooden shipping containers for sale (260 / 0) | high CPC ($16) but check intent first
/conex-boxes-for-sale/ | Category | Conex Boxes for Sale | conex shipping containers for sale (140 / 28) | conex box for sale, conex container

## 3. Modified containers & container homes (higher-ticket, large audience)
/modified-shipping-containers/ | Hub | Modified Shipping Containers | modified shipping containers (check vol) | container offices, container workshops, container storage conversions
/shipping-container-homes-for-sale/ | Category | Shipping Container Homes for Sale | shipping container homes for sale (8,100 / 14) | shipping containers homes for sale near me (260 / 4), shipping containers tiny homes for sale (210 / 9)
/prefab-shipping-container-homes/ | Category | Prefab Shipping Container Homes | prefab shipping container homes (1,900 / 19) | prefabricated (1,900 / 18), modular (1,900 / 18), prefab for sale (170 / 17), premade/prebuilt (170 / 34 / 12)
/shipping-container-homes/ | Guide hub | Shipping Container Homes: Cost, Plans & Ideas | shipping container homes (40,500 / 17) | link out to all home guides below
/3-bedroom-shipping-container-homes-for-sale/ | Category | 3 Bedroom Container Homes | 3 bedroom shipping container homes for sale (1,000 / 0)
/shipping-container-barns/ | Category | Shipping Container Barns | shipping container barn (1,600 / 0)
/shipping-container-ramps/ | Accessory product | Shipping Container Ramps | shipping container ramp (1,000 / 0, CPC $7)

### Added 2026-11-28 (keyword round 5, OpenSEO)
/prefab-adu/ | Category | Prefab ADU Homes Built from Shipping Containers | prefab adu (6,600 / 2) | prefab adu homes, backyard adu prefab, 1 bedroom adu prefab, 2 bedroom adu prefab, modern adu prefab, best prefab adu, prefab adu cost, 2 story adu
/modular-homes-for-sale/ | Category | Modular Homes for Sale, Built from Steel Containers | modular homes for sale (49,500 / 8) | 2 story modular homes for sale, small modular homes for sale, modular homes for sale with prices, discounted modular homes for sale, cheap modular homes, modular and prefab homes, two story prefab homes, modern prefab homes
/affordable-prefab-homes/ | Category | Affordable Prefab Homes Built from Shipping Containers | affordable prefab homes (3,600 / 0) | cheap / budget / inexpensive / economical / most affordable prefab homes, prefab homes low cost, prefab homes to buy, prefab small house for sale, small house prefab homes, affordable container homes for sale
/pre-built-cabins/ | Category | Pre-Built Cabins for Sale | pre built cabins (2,400 / 16) | modular cabins, buy a prefab cabin, prefab cabin prices, affordable prefab cabins
/prefab-sheds/ | Category | Prefab Sheds Made from Steel Containers | prefab shed (9,900 / 9) | pre built sheds, metal shed, heavy duty metal shed, galvanized steel shed, large / insulated / backyard / cheap storage sheds for sale, modern shed
/metal-storage-buildings/ | Category | Metal Storage Buildings: Portable Steel Containers | metal storage buildings (27,100 / 0) | portable storage buildings, galvanized steel storage container, new storage container for sale
These pages list products filed under other categories through `featuredProducts`. Round-5 keywords for products we do not sell (flat rack, open top, reefer, A-frame and timber-size sheds) stay in the CSV as bank rows.

## 4. Location pages (local/near-me, low KD, high CPC). Build as /shipping-containers-for-sale/{state-or-city}/
Phase 1 priority:
/shipping-containers-for-sale/texas/ | shipping containers for sale in texas (170 / 16)
/shipping-containers-for-sale/houston-tx/ | shipping containers for sale houston (390 / 0, CPC $7.47)
/shipping-containers-for-sale/dallas-tx/ | shipping containers for sale dallas (140 / 0)
/shipping-containers-for-sale/san-antonio-tx/ | shipping containers for sale san antonio (140 / 0)
/shipping-containers-for-sale/los-angeles-ca/ | shipping containers for sale los angeles (170 / 0, CPC $9.59)
/shipping-containers-for-sale/phoenix-az/ | shipping containers for sale in phoenix (140 / 5, CPC $8.50)
/shipping-containers-for-sale/chicago-il/ | shipping containers for sale chicago (140 / 0)
/shipping-containers-for-sale/new-york/ | shipping containers for sale nyc (140 / 0)
/shipping-containers-for-sale/tampa-fl/ | shipping containers for sale tampa (110 / 0, CPC $12.50)
/shipping-containers-for-sale/kansas-city-mo/ | shipping containers for sale kansas city (140 / 0)
/shipping-containers-for-sale/tulsa-ok/ | shipping containers for sale tulsa (140 / 0)
/shipping-containers-for-sale/oklahoma-city-ok/ | (110 / 0)
/shipping-containers-for-sale/albuquerque-nm/ | (170 / 0)
/shipping-containers-for-sale/maine/ | maine shipping containers for sale (170 / 0)
/shipping-containers-for-sale/minnesota/ | (110 / 3.39 CPC)
/shipping-containers-for-sale/portland-or/ | (110 / 0)
/shipping-containers-for-sale/las-vegas-nv/ | (110 / 0)
/shipping-containers-for-sale/seattle-wa/ | (110)
/shipping-containers-for-sale/charleston-sc/ | (110)
Rule: each location page needs genuinely unique content (local delivery times, local regulations/permits, local depot info). No thin duplicated pages.

## 5. Informational guides / blog (/guides/)
/guides/shipping-container-sizes/ | shipping container sizes (5,400 / 0) | shipping container sizes dimensions (8,100 / 9), shipping sea container sizes (8,100 / 27), shipping container standard sizes (1,600 / 12), shipping container dim (8,100 / 15), high cube shipping container sizes (590 / 0), shipping container sizes prices (390 / 26)
/guides/shipping-container-cost/ | shipping container cost (3,600 / 28) | how much do used shipping containers cost (390 / 6), shipping containers for sale cost (210 / 16)
/guides/how-much-do-shipping-container-homes-cost/ | how much are shipping container homes (480 / 7) | how much does shipping container homes cost (390 / 4), price shipping container homes (1,300 / 1), affordable shipping container homes (880 / 1)
/guides/shipping-container-home-plans/ | building plans for shipping container homes (3,600 / 0) | blueprints for shipping container homes (3,600 / 0), 4 bedroom shipping container homes plans (210 / 0)
/guides/how-to-build-a-shipping-container-home/ | how to build shipping container homes (390 / 0) | shipping container homes build (1,900 / 23), construction (880 / 23), do it yourself (880), turning shipping containers into homes (390 / 7)
/guides/shipping-container-home-foundations/ | foundations for shipping container homes (140) | footings for shipping container homes (140)
/guides/shipping-container-home-ideas/ | shipping container homes ideas (480 / 16) | cool, modern (320 / 15), contemporary (320 / 13), luxury (590 / 9), interior (320 / 2), two story (720 / 0), underground (260 / 0), off grid (170 / 0)
/guides/pros-and-cons-of-shipping-container-homes/ | pros and cons of shipping container homes (140 / 0)
/guides/buying-a-used-shipping-container-checklist/ | where to buy used shipping containers (170 / 28) | inspection checklist, cargo-worthy vs wind-and-watertight grades
/guides/one-trip-vs-used-shipping-containers/ | (supporting, long-tail)
/guides/shipping-container-delivery-and-site-prep/ | transactional support: delivery, tilt-bed, ground prep, permits
/guides/shipping-container-permits-by-state/ | permit/zoning regulations (check volumes before building)
/guides/shipping-container-grades-explained/ | new vs one-trip vs cargo-worthy vs wind-and-watertight (WWT) vs as-is

## 6. Trust & conversion pages
/get-a-quote/ | Quote form (noindex not needed; internal link target)
/delivery/ | Delivery areas and costs
/financing/ | optional
/about/ | /contact/ | /faq/ | /privacy-policy/ | /terms/ | /shipping-returns/

## Cross-cutting notes
- Highest-value commercial cluster: "shipping containers for sale" family (~40k, KD ~31) + used (6.6k, KD 17).
- Easiest wins (KD 0-10, real volume): used 20 foot (3,600 / 0), 20/40 ft used variants, container sizes (5,400 / 0), container home plans (3,600 / 0), city pages.
- Highest CPC signals buying intent: Tampa $12.50, Phoenix $8.50, Houston $7.47, LA $9.59, ramps $7.18.
- Cannibalisation to watch: "shipping container homes" (guide hub) vs "shipping container homes for sale" (category); "shipping container sizes" guide vs size-specific categories.
- Excluded on purpose (not our business / navigational): container tracking terms, terminals/ports, stock, moving containers (PODS-style), rental/hire (rental 2,900 vol, $16 CPC – revisit only if hire is added later).
- OpenSEO project: Shipping Containers USA, id 8de1e89b-e355-4154-870a-18bfe717a276.
