import { ProductPageData } from '../types/seo';

// Catalog products imported from the supplier catalog (Atlas Container Supply).
// Descriptions are written in our own words from the listed features. Prices confirmed by the owner 2026-12-09 (previously the supplier's listed prices):
// confirmed. Rows with a kw have their own researched primary keyword (US volume >= 110, KD < 25,
// transactional or commercial) and are indexable; rows without one stay noindex and out of the sitemap.

interface CatalogRow {
  slug: string;
  categoryPath: string;
  name: string;
  shortName: string;
  condition: string;
  price: number;
  sizeLabel: string;
  typeLabel: string;
  image: string;
  gallery: string[];
  summary: string;
  description: string[];
  features: { label: string; detail: string }[];
  bestFor: string[];
  related: string[];
  kw?: string;
  vol?: string;
  kd?: string;
  about?: string;
  metaPhrase?: string;
  h1?: string;
}

const ROWS: CatalogRow[] = [
  {
    "description": [
      "If you are looking for a 3 bedroom modular home, the Luxury 3 Bedroom Modular Container Home Villa is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $95,700 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include 3 bedroom layout, insulated walls, large windows, furnishings. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this 3 bedroom modular home",
    "metaPhrase": "a 3 bedroom modular home",
    "summary": "The Luxury 3 Bedroom Modular Container Home Villa is a 3 bedroom modular home, with 3 bedroom layout, insulated walls, large windows. From $95,700, sales only.",
    "slug": "luxury-3-bedroom-prefabricated-modular-container-home-villa",
    "categoryPath": "/shipping-container-homes-for-sale/",
    "name": "Luxury 3 Bedroom Modular Container Home Villa",
    "shortName": "Luxury 3 Bedroom Container Home Villa",
    "condition": "New, Built to Order",
    "price": 95700,
    "sizeLabel": "container home",
    "typeLabel": "container home",
    "image": "/images/atlas-luxury-3-bedroom-prefabricated-modular-container-home-villa.webp",
    "gallery": [
      "/images/atlas-g-1432-2.webp",
      "/images/atlas-g-1432-3.webp",
      "/images/atlas-g-1432-4.webp"
    ],
    "features": [
      {
        "label": "Prefab Container Build",
        "detail": "Built off site, so installation on your property is quicker than a standard build."
      },
      {
        "label": "Insulated Living Space",
        "detail": "Fitted with insulation and interior finishes as described in the specification."
      },
      {
        "label": "Permits Apply",
        "detail": "Local zoning and building codes decide where it can be placed. Check with your planning office."
      }
    ],
    "bestFor": [
      "Tiny and guest homes",
      "Short-term rentals",
      "Accessory dwellings (check permits)"
    ],
    "related": [
      "luxury-1bhk-duplex-container-home-with-spacious-outdoor-deck",
      "4-bedroom-2-story-luxury-modular-container-home-villa",
      "modern-single-storey-container-house-with-spacious-deck"
    ],
    "kw": "3 bedroom modular home",
    "vol": "1000",
    "kd": "0"
  },
  {
    "description": [
      "If you are looking for a 1 bedroom container home, the Luxury 1BHK Duplex Container Home with Spacious Outdoor Deck is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $54,999 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include 1 bedroom layout, insulated walls, an outdoor deck or balcony, furnishings, a two-storey layout. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this 1 bedroom container home",
    "metaPhrase": "a 1 bedroom container home",
    "summary": "The Luxury 1BHK Duplex Container Home with Spacious Outdoor Deck is a 1 bedroom container home, with 1 bedroom layout, insulated walls, an outdoor deck or balcony. From $54,999, sales only.",
    "slug": "luxury-1bhk-duplex-container-home-with-spacious-outdoor-deck",
    "categoryPath": "/shipping-container-homes-for-sale/",
    "name": "Luxury 1BHK Duplex Container Home with Spacious Outdoor Deck",
    "shortName": "Luxury 1BHK Duplex Container Home",
    "condition": "New, Built to Order",
    "price": 54999,
    "sizeLabel": "container home",
    "typeLabel": "container home",
    "image": "/images/atlas-luxury-1bhk-duplex-container-home-with-spacious-outdoor-deck.webp",
    "gallery": [
      "/images/atlas-g-1426-2.webp",
      "/images/atlas-g-1426-3.webp",
      "/images/atlas-g-1426-4.webp"
    ],
    "features": [
      {
        "label": "Prefab Container Build",
        "detail": "Built off site, so installation on your property is quicker than a standard build."
      },
      {
        "label": "Insulated Living Space",
        "detail": "Fitted with insulation and interior finishes as described in the specification."
      },
      {
        "label": "Permits Apply",
        "detail": "Local zoning and building codes decide where it can be placed. Check with your planning office."
      }
    ],
    "bestFor": [
      "Tiny and guest homes",
      "Short-term rentals",
      "Accessory dwellings (check permits)"
    ],
    "related": [
      "luxury-3-bedroom-prefabricated-modular-container-home-villa",
      "4-bedroom-2-story-luxury-modular-container-home-villa",
      "modern-single-storey-container-house-with-spacious-deck"
    ],
    "kw": "1 bedroom container home",
    "vol": "140",
    "kd": "0",
    "h1": "1 Bedroom Container Home: Luxury 1BHK Duplex Container Home with Spacious Outdoor Deck"
  },
  {
    "description": [
      "If you are looking for a 4 bedroom container home, the 4 Bedroom 2-Story Modular Container Home is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $48,000 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include 4 bedroom layout, insulated walls, an outdoor deck or balcony, furnishings, a two-storey layout. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this 4 bedroom container home",
    "metaPhrase": "a 4 bedroom container home",
    "summary": "The 4 Bedroom 2-Story Modular Container Home is a 4 bedroom container home, with 4 bedroom layout, insulated walls, an outdoor deck or balcony. From $48,000, sales only.",
    "slug": "4-bedroom-2-story-luxury-modular-container-home-villa",
    "categoryPath": "/shipping-container-homes-for-sale/",
    "name": "4 Bedroom 2-Story Modular Container Home",
    "shortName": "4 Bedroom 2-Story Container Home",
    "condition": "New, Built to Order",
    "price": 48000,
    "sizeLabel": "container home",
    "typeLabel": "container home",
    "image": "/images/atlas-4-bedroom-2-story-luxury-modular-container-home-villa.webp",
    "gallery": [
      "/images/atlas-g-1419-1.webp",
      "/images/atlas-g-1419-2.webp",
      "/images/atlas-g-1419-3.webp"
    ],
    "features": [
      {
        "label": "Prefab Container Build",
        "detail": "Built off site, so installation on your property is quicker than a standard build."
      },
      {
        "label": "Insulated Living Space",
        "detail": "Fitted with insulation and interior finishes as described in the specification."
      },
      {
        "label": "Permits Apply",
        "detail": "Local zoning and building codes decide where it can be placed. Check with your planning office."
      }
    ],
    "bestFor": [
      "Tiny and guest homes",
      "Short-term rentals",
      "Accessory dwellings (check permits)"
    ],
    "related": [
      "luxury-3-bedroom-prefabricated-modular-container-home-villa",
      "luxury-1bhk-duplex-container-home-with-spacious-outdoor-deck",
      "modern-single-storey-container-house-with-spacious-deck"
    ],
    "kw": "4 bedroom container home",
    "vol": "320",
    "kd": "0"
  },
  {
    "description": [
      "If you are looking for a container house, the Modern Single-Storey Container House with Spacious Deck is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $46,000 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include insulated walls, an outdoor deck or balcony, off-grid options, furnishings. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this container house",
    "metaPhrase": "a container house",
    "summary": "The Modern Single-Storey Container House with Spacious Deck is a container house, with insulated walls, an outdoor deck or balcony, off-grid options. From $46,000, sales only.",
    "slug": "modern-single-storey-container-house-with-spacious-deck",
    "categoryPath": "/shipping-container-homes-for-sale/",
    "name": "Modern Single-Storey Container House with Spacious Deck",
    "shortName": "Modern Single-Storey Container House",
    "condition": "New, Built to Order",
    "price": 46000,
    "sizeLabel": "container home",
    "typeLabel": "container home",
    "image": "/images/atlas-modern-single-storey-container-house-with-spacious-deck.webp",
    "gallery": [
      "/images/atlas-g-1410-1.webp",
      "/images/atlas-g-1410-2.webp",
      "/images/atlas-g-1410-3.webp",
      "/images/atlas-g-1410-4.webp"
    ],
    "features": [
      {
        "label": "Prefab Container Build",
        "detail": "Built off site, so installation on your property is quicker than a standard build."
      },
      {
        "label": "Insulated Living Space",
        "detail": "Fitted with insulation and interior finishes as described in the specification."
      },
      {
        "label": "Permits Apply",
        "detail": "Local zoning and building codes decide where it can be placed. Check with your planning office."
      }
    ],
    "bestFor": [
      "Tiny and guest homes",
      "Short-term rentals",
      "Accessory dwellings (check permits)"
    ],
    "related": [
      "luxury-3-bedroom-prefabricated-modular-container-home-villa",
      "luxury-1bhk-duplex-container-home-with-spacious-outdoor-deck",
      "4-bedroom-2-story-luxury-modular-container-home-villa"
    ],
    "kw": "container house",
    "vol": "14800",
    "kd": "14"
  },
  {
    "description": [
      "If you are looking for a luxury tiny home, the Luxury 1 Bedroom Tiny Home with Rooftop Deck is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $34,999 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include 1 bedroom layout, insulated walls, a bathroom, an outdoor deck or balcony, large windows. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this luxury tiny home",
    "metaPhrase": "a luxury tiny home",
    "summary": "The Luxury 1 Bedroom Tiny Home with Rooftop Deck is a luxury tiny home, with 1 bedroom layout, insulated walls, a bathroom. From $34,999, sales only.",
    "slug": "luxury-1-bedroom-tiny-home-with-rooftop-deck",
    "categoryPath": "/tiny-house-container-homes/",
    "name": "Luxury 1 Bedroom Tiny Home with Rooftop Deck",
    "shortName": "Luxury 1 Bedroom Tiny Home with Rooftop Deck",
    "condition": "New, Built to Order",
    "price": 34999,
    "sizeLabel": "tiny home",
    "typeLabel": "tiny home",
    "image": "/images/atlas-luxury-1-bedroom-tiny-home-with-rooftop-deck.webp",
    "gallery": [
      "/images/atlas-g-1402-1.webp",
      "/images/atlas-g-1402-2.webp",
      "/images/atlas-g-1402-3.webp",
      "/images/atlas-g-1402-4.webp"
    ],
    "features": [
      {
        "label": "Prefab Container Build",
        "detail": "Built off site, so installation on your property is quicker than a standard build."
      },
      {
        "label": "Insulated Living Space",
        "detail": "Fitted with insulation and interior finishes as described in the specification."
      },
      {
        "label": "Permits Apply",
        "detail": "Local zoning and building codes decide where it can be placed. Check with your planning office."
      }
    ],
    "bestFor": [
      "Tiny and guest homes",
      "Short-term rentals",
      "Accessory dwellings (check permits)"
    ],
    "related": [],
    "kw": "luxury tiny home",
    "vol": "3600",
    "kd": "10"
  },
  {
    "description": [
      "If you are looking for a luxury container home, the Luxury 40ft prefab container house with easy-folding sandwich panels is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $30,490 is the depot price, and delivery is quoted for your ZIP code.",
      "Full specifications are confirmed on your quote. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this luxury container home",
    "metaPhrase": "a luxury container home",
    "summary": "The Luxury 40ft prefab container house with easy-folding sandwich panels is a luxury container home. From $30,490, sales only.",
    "slug": "luxury-40ft-prefab-container-house-with-easy-folding-sandwich-panels",
    "categoryPath": "/shipping-container-homes-for-sale/",
    "name": "Luxury 40ft prefab container house with easy-folding sandwich panels",
    "shortName": "Luxury 40ft prefab container house",
    "condition": "New, Built to Order",
    "price": 30490,
    "sizeLabel": "40ft",
    "typeLabel": "container home",
    "image": "/images/atlas-luxury-40ft-prefab-container-house-with-easy-folding-sandwic.webp",
    "gallery": [
      "/images/atlas-g-1396-2.webp",
      "/images/atlas-g-1396-3.webp",
      "/images/atlas-g-1396-4.webp"
    ],
    "features": [
      {
        "label": "Prefab Container Build",
        "detail": "Built off site, so installation on your property is quicker than a standard build."
      },
      {
        "label": "Insulated Living Space",
        "detail": "Fitted with insulation and interior finishes as described in the specification."
      },
      {
        "label": "Permits Apply",
        "detail": "Local zoning and building codes decide where it can be placed. Check with your planning office."
      }
    ],
    "bestFor": [
      "Tiny and guest homes",
      "Short-term rentals",
      "Accessory dwellings (check permits)"
    ],
    "related": [
      "luxury-3-bedroom-prefabricated-modular-container-home-villa",
      "luxury-1bhk-duplex-container-home-with-spacious-outdoor-deck",
      "4-bedroom-2-story-luxury-modular-container-home-villa"
    ],
    "kw": "luxury container home",
    "vol": "1000",
    "kd": "6",
    "h1": "Luxury Container Home: Luxury 40ft prefab container house with easy-folding sandwich panels"
  },
  {
    "description": [
      "If you are looking for a 40ft container home, the Customized 40ft Container Home, 1 Bedroom is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $14,549 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include 1 bedroom layout, insulated walls, a kitchen, a bathroom, off-grid options. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this 40ft container home",
    "metaPhrase": "a 40ft container home",
    "summary": "The Customized 40ft Container Home, 1 Bedroom is a 40ft container home, with 1 bedroom layout, insulated walls, a kitchen. From $14,549, sales only.",
    "slug": "customized-40ft-shipping-container-made-into-luxurious-1-bedroom",
    "categoryPath": "/shipping-container-homes-for-sale/",
    "name": "Customized 40ft Container Home, 1 Bedroom",
    "shortName": "Customized 40ft Container Home",
    "condition": "New, Built to Order",
    "price": 14549,
    "sizeLabel": "40ft",
    "typeLabel": "container home",
    "image": "/images/atlas-customized-40ft-shipping-container-made-into-luxurious-1-bed.webp",
    "gallery": [
      "/images/atlas-g-1391-1.webp",
      "/images/atlas-g-1391-2.webp",
      "/images/atlas-g-1391-3.webp"
    ],
    "features": [
      {
        "label": "Prefab Container Build",
        "detail": "Built off site, so installation on your property is quicker than a standard build."
      },
      {
        "label": "Insulated Living Space",
        "detail": "Fitted with insulation and interior finishes as described in the specification."
      },
      {
        "label": "Permits Apply",
        "detail": "Local zoning and building codes decide where it can be placed. Check with your planning office."
      }
    ],
    "bestFor": [
      "Tiny and guest homes",
      "Short-term rentals",
      "Accessory dwellings (check permits)"
    ],
    "related": [
      "luxury-3-bedroom-prefabricated-modular-container-home-villa",
      "luxury-1bhk-duplex-container-home-with-spacious-outdoor-deck",
      "4-bedroom-2-story-luxury-modular-container-home-villa"
    ],
    "kw": "40ft container home",
    "vol": "720",
    "kd": "0"
  },
  {
    "description": [
      "If you are looking for a shipping container house, the 40ft Ready Made Villa Design Container House is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $8,440 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include insulated walls, an outdoor deck or balcony, large windows, off-grid options, furnishings. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this shipping container house for sale",
    "metaPhrase": "a shipping container house for sale",
    "summary": "The 40ft Ready Made Villa Design Container House is a shipping container house for sale, with insulated walls, an outdoor deck or balcony, large windows. From $8,440, sales only.",
    "slug": "40ft-ready-made-villa-design-container-house",
    "categoryPath": "/shipping-container-homes-for-sale/",
    "name": "40ft Ready Made Villa Design Container House",
    "shortName": "40ft Ready Made Villa Design Container House",
    "condition": "New, Built to Order",
    "price": 8440,
    "sizeLabel": "40ft",
    "typeLabel": "container home",
    "image": "/images/atlas-40ft-ready-made-villa-design-container-house.webp",
    "gallery": [
      "/images/atlas-g-1371-1.webp",
      "/images/atlas-g-1371-2.webp",
      "/images/atlas-g-1371-3.webp",
      "/images/atlas-g-1371-4.webp"
    ],
    "features": [
      {
        "label": "Prefab Container Build",
        "detail": "Built off site, so installation on your property is quicker than a standard build."
      },
      {
        "label": "Insulated Living Space",
        "detail": "Fitted with insulation and interior finishes as described in the specification."
      },
      {
        "label": "Permits Apply",
        "detail": "Local zoning and building codes decide where it can be placed. Check with your planning office."
      }
    ],
    "bestFor": [
      "Tiny and guest homes",
      "Short-term rentals",
      "Accessory dwellings (check permits)"
    ],
    "related": [
      "luxury-3-bedroom-prefabricated-modular-container-home-villa",
      "luxury-1bhk-duplex-container-home-with-spacious-outdoor-deck",
      "4-bedroom-2-story-luxury-modular-container-home-villa"
    ],
    "kw": "shipping container house for sale",
    "vol": "8100",
    "kd": "6",
    "h1": "Shipping Container House for Sale: 40ft Ready Made Villa Design Container House"
  },
  {
    "description": [
      "If you are looking for a 40ft container house, the Custom 40ft Shipping Container House is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $7,549 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include a kitchen, a bathroom, off-grid options, furnishings. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this 40ft container house",
    "metaPhrase": "a 40ft container house",
    "summary": "The Custom 40ft Shipping Container House is a 40ft container house, with a kitchen, a bathroom, off-grid options. From $7,549, sales only.",
    "slug": "custom-40ft-shipping-container-house",
    "categoryPath": "/shipping-container-homes-for-sale/",
    "name": "Custom 40ft Shipping Container House",
    "shortName": "Custom 40ft Shipping Container House",
    "condition": "New, Built to Order",
    "price": 7549,
    "sizeLabel": "40ft",
    "typeLabel": "container home",
    "image": "/images/atlas-custom-40ft-shipping-container-house.webp",
    "gallery": [
      "/images/atlas-g-1347-1.webp",
      "/images/atlas-g-1347-2.webp",
      "/images/atlas-g-1347-3.webp",
      "/images/atlas-g-1347-4.webp"
    ],
    "features": [
      {
        "label": "Prefab Container Build",
        "detail": "Built off site, so installation on your property is quicker than a standard build."
      },
      {
        "label": "Insulated Living Space",
        "detail": "Fitted with insulation and interior finishes as described in the specification."
      },
      {
        "label": "Permits Apply",
        "detail": "Local zoning and building codes decide where it can be placed. Check with your planning office."
      }
    ],
    "bestFor": [
      "Tiny and guest homes",
      "Short-term rentals",
      "Accessory dwellings (check permits)"
    ],
    "related": [
      "luxury-3-bedroom-prefabricated-modular-container-home-villa",
      "luxury-1bhk-duplex-container-home-with-spacious-outdoor-deck",
      "4-bedroom-2-story-luxury-modular-container-home-villa"
    ],
    "kw": "40ft container house",
    "vol": "720",
    "kd": "0"
  },
  {
    "description": [
      "If you are looking for a container cabin, the Custom 20ft Cozy Cabin Container House is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $7,149 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include insulated walls, a kitchen, a bathroom, off-grid options. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this container cabin for sale",
    "metaPhrase": "a container cabin for sale",
    "summary": "The Custom 20ft Cozy Cabin Container House is a container cabin for sale, with insulated walls, a kitchen, a bathroom. From $7,149, sales only.",
    "slug": "custom-20ft-cozy-cabin-container-house",
    "categoryPath": "/shipping-container-cabins/",
    "name": "Custom 20ft Cozy Cabin Container House",
    "shortName": "Custom 20ft Cozy Cabin Container House",
    "condition": "New, Built to Order",
    "price": 7149,
    "sizeLabel": "20ft",
    "typeLabel": "container cabin",
    "image": "/images/atlas-custom-20ft-cozy-cabin-container-house.webp",
    "gallery": [
      "/images/atlas-g-1338-3.webp",
      "/images/atlas-g-1338-4.webp"
    ],
    "features": [
      {
        "label": "Prefab Container Build",
        "detail": "Built off site, so installation on your property is quicker than a standard build."
      },
      {
        "label": "Insulated Living Space",
        "detail": "Fitted with insulation and interior finishes as described in the specification."
      },
      {
        "label": "Permits Apply",
        "detail": "Local zoning and building codes decide where it can be placed. Check with your planning office."
      }
    ],
    "bestFor": [
      "Tiny and guest homes",
      "Short-term rentals",
      "Accessory dwellings (check permits)"
    ],
    "related": [
      "1-bedroom-portable-cabin-with-verandah"
    ],
    "kw": "container cabin for sale",
    "vol": "140",
    "kd": "0",
    "h1": "Custom 20ft Cozy Cabin Container House for Sale"
  },
  {
    "description": [
      "If you are looking for a 20ft container home, the Fully Equipped 20ft Shipping Container Home is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $6,900 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include heating, a kitchen, a bathroom, large windows, LED lighting. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this 20ft container home",
    "metaPhrase": "a 20ft container home",
    "summary": "The Fully Equipped 20ft Shipping Container Home is a 20ft container home, with heating, a kitchen, a bathroom. From $6,900, sales only.",
    "slug": "fully-equipped-20ft-shipping-container-home",
    "categoryPath": "/shipping-container-homes-for-sale/",
    "name": "Fully Equipped 20ft Shipping Container Home",
    "shortName": "Fully Equipped 20ft Shipping Container Home",
    "condition": "New, Built to Order",
    "price": 6900,
    "sizeLabel": "20ft",
    "typeLabel": "container home",
    "image": "/images/atlas-fully-equipped-20ft-shipping-container-home.webp",
    "gallery": [
      "/images/atlas-g-1328-1.webp",
      "/images/atlas-g-1328-2.webp",
      "/images/atlas-g-1328-3.webp",
      "/images/atlas-g-1328-4.webp"
    ],
    "features": [
      {
        "label": "Prefab Container Build",
        "detail": "Built off site, so installation on your property is quicker than a standard build."
      },
      {
        "label": "Insulated Living Space",
        "detail": "Fitted with insulation and interior finishes as described in the specification."
      },
      {
        "label": "Permits Apply",
        "detail": "Local zoning and building codes decide where it can be placed. Check with your planning office."
      }
    ],
    "bestFor": [
      "Tiny and guest homes",
      "Short-term rentals",
      "Accessory dwellings (check permits)"
    ],
    "related": [
      "luxury-3-bedroom-prefabricated-modular-container-home-villa",
      "luxury-1bhk-duplex-container-home-with-spacious-outdoor-deck",
      "4-bedroom-2-story-luxury-modular-container-home-villa"
    ],
    "kw": "20ft container home",
    "vol": "880",
    "kd": "0"
  },
  {
    "description": [
      "If you are looking for a container home kit, the 20ft Prefab Shipping Container Home is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $6,430 is the depot price, and delivery is quoted for your ZIP code.",
      "Full specifications are confirmed on your quote. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this container home kit",
    "metaPhrase": "a container home kit",
    "summary": "The 20ft Prefab Shipping Container Home is a container home kit. From $6,430, sales only.",
    "slug": "high-quality-20ft-prefab-shipping-container-house",
    "categoryPath": "/shipping-container-homes-for-sale/",
    "name": "20ft Prefab Shipping Container Home",
    "shortName": "20ft Prefab Container Home",
    "condition": "New, Built to Order",
    "price": 6430,
    "sizeLabel": "20ft",
    "typeLabel": "container home",
    "image": "/images/atlas-high-quality-20ft-prefab-shipping-container-house.webp",
    "gallery": [
      "/images/atlas-g-1323-1.webp",
      "/images/atlas-g-1323-2.webp",
      "/images/atlas-g-1323-3.webp"
    ],
    "features": [
      {
        "label": "Prefab Container Build",
        "detail": "Built off site, so installation on your property is quicker than a standard build."
      },
      {
        "label": "Insulated Living Space",
        "detail": "Fitted with insulation and interior finishes as described in the specification."
      },
      {
        "label": "Permits Apply",
        "detail": "Local zoning and building codes decide where it can be placed. Check with your planning office."
      }
    ],
    "bestFor": [
      "Tiny and guest homes",
      "Short-term rentals",
      "Accessory dwellings (check permits)"
    ],
    "related": [
      "luxury-3-bedroom-prefabricated-modular-container-home-villa",
      "luxury-1bhk-duplex-container-home-with-spacious-outdoor-deck",
      "4-bedroom-2-story-luxury-modular-container-home-villa"
    ],
    "kw": "container home kit",
    "vol": "390",
    "kd": "5",
    "h1": "Container Home Kit: 20ft Prefab Shipping Container Home"
  },
  {
    "description": [
      "If you are looking for a modular container home, the 40ft Luxury Prefab Modern Container Home is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $6,349 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include insulated walls. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this modular container home",
    "metaPhrase": "a modular container home",
    "summary": "The 40ft Luxury Prefab Modern Container Home is a modular container home, with insulated walls. From $6,349, sales only.",
    "slug": "40ft-luxury-good-quality-prefab-modern-container-home",
    "categoryPath": "/shipping-container-homes-for-sale/",
    "name": "40ft Luxury Prefab Modern Container Home",
    "shortName": "40ft Luxury Prefab Container Home",
    "condition": "New, Built to Order",
    "price": 6349,
    "sizeLabel": "40ft",
    "typeLabel": "container home",
    "image": "/images/atlas-40ft-luxury-good-quality-prefab-modern-container-home.webp",
    "gallery": [
      "/images/atlas-g-1318-1.webp",
      "/images/atlas-g-1318-2.webp",
      "/images/atlas-g-1318-3.webp"
    ],
    "features": [
      {
        "label": "Prefab Container Build",
        "detail": "Built off site, so installation on your property is quicker than a standard build."
      },
      {
        "label": "Insulated Living Space",
        "detail": "Fitted with insulation and interior finishes as described in the specification."
      },
      {
        "label": "Permits Apply",
        "detail": "Local zoning and building codes decide where it can be placed. Check with your planning office."
      }
    ],
    "bestFor": [
      "Tiny and guest homes",
      "Short-term rentals",
      "Accessory dwellings (check permits)"
    ],
    "related": [
      "luxury-3-bedroom-prefabricated-modular-container-home-villa",
      "luxury-1bhk-duplex-container-home-with-spacious-outdoor-deck",
      "4-bedroom-2-story-luxury-modular-container-home-villa"
    ],
    "kw": "modular container home",
    "vol": "5400",
    "kd": "17",
    "h1": "Modular Container Home: 40ft Luxury Prefab Modern Container Home"
  },
  {
    "description": [
      "If you are looking for a 20ft shipping container home, the Custom 20ft Shipping Container Home With Water Tank is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $4,549 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include a kitchen, a bathroom, a water tank, off-grid options. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this 20ft shipping container home",
    "metaPhrase": "a 20ft shipping container home",
    "summary": "The Custom 20ft Shipping Container Home With Water Tank is a 20ft shipping container home, with a kitchen, a bathroom, a water tank. From $4,549, sales only.",
    "slug": "custom-20ft-shipping-container-home-with-water-tank",
    "categoryPath": "/shipping-container-homes-for-sale/",
    "name": "Custom 20ft Shipping Container Home With Water Tank",
    "shortName": "Custom 20ft Shipping Container Home",
    "condition": "New, Built to Order",
    "price": 4549,
    "sizeLabel": "20ft",
    "typeLabel": "container home",
    "image": "/images/atlas-custom-20ft-shipping-container-home-with-water-tank.webp",
    "gallery": [
      "/images/atlas-g-1307-1.webp",
      "/images/atlas-g-1307-2.webp",
      "/images/atlas-g-1307-3.webp",
      "/images/atlas-g-1307-4.webp"
    ],
    "features": [
      {
        "label": "Prefab Container Build",
        "detail": "Built off site, so installation on your property is quicker than a standard build."
      },
      {
        "label": "Insulated Living Space",
        "detail": "Fitted with insulation and interior finishes as described in the specification."
      },
      {
        "label": "Permits Apply",
        "detail": "Local zoning and building codes decide where it can be placed. Check with your planning office."
      }
    ],
    "bestFor": [
      "Tiny and guest homes",
      "Short-term rentals",
      "Accessory dwellings (check permits)"
    ],
    "related": [
      "luxury-3-bedroom-prefabricated-modular-container-home-villa",
      "luxury-1bhk-duplex-container-home-with-spacious-outdoor-deck",
      "4-bedroom-2-story-luxury-modular-container-home-villa"
    ],
    "kw": "20ft shipping container home",
    "vol": "480",
    "kd": "0"
  },
  {
    "description": [
      "If you are looking for a custom container home, the Custom 20ft Shipping Container House is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $4,049 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include insulated walls, air conditioning, heating, a bathroom, large windows. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this custom container home",
    "metaPhrase": "a custom container home",
    "summary": "The Custom 20ft Shipping Container House is a custom container home, with insulated walls, air conditioning, heating. From $4,049, sales only.",
    "slug": "custom-20ft-shipping-container-house",
    "categoryPath": "/shipping-container-homes-for-sale/",
    "name": "Custom 20ft Shipping Container House",
    "shortName": "Custom 20ft Shipping Container House",
    "condition": "New, Built to Order",
    "price": 4049,
    "sizeLabel": "20ft",
    "typeLabel": "container home",
    "image": "/images/atlas-custom-20ft-shipping-container-house.webp",
    "gallery": [
      "/images/atlas-g-1301-1.webp",
      "/images/atlas-g-1301-2.webp",
      "/images/atlas-g-1301-3.webp",
      "/images/atlas-g-1301-4.webp"
    ],
    "features": [
      {
        "label": "Prefab Container Build",
        "detail": "Built off site, so installation on your property is quicker than a standard build."
      },
      {
        "label": "Insulated Living Space",
        "detail": "Fitted with insulation and interior finishes as described in the specification."
      },
      {
        "label": "Permits Apply",
        "detail": "Local zoning and building codes decide where it can be placed. Check with your planning office."
      }
    ],
    "bestFor": [
      "Tiny and guest homes",
      "Short-term rentals",
      "Accessory dwellings (check permits)"
    ],
    "related": [
      "luxury-3-bedroom-prefabricated-modular-container-home-villa",
      "luxury-1bhk-duplex-container-home-with-spacious-outdoor-deck",
      "4-bedroom-2-story-luxury-modular-container-home-villa"
    ],
    "kw": "custom container home",
    "vol": "480",
    "kd": "22",
    "h1": "Custom Container Home: Custom 20ft Shipping Container House"
  },
  {
    "description": [
      "If you are looking for a modified shipping container, the 20ft Modified Container House is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $13,038 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include a bathroom. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this modified shipping container",
    "metaPhrase": "a modified shipping container",
    "summary": "The 20ft Modified Container House is a modified shipping container, with a bathroom. From $13,038, sales only.",
    "slug": "20ft-modified-container-house",
    "categoryPath": "/shipping-container-homes-for-sale/",
    "name": "20ft Modified Container House",
    "shortName": "20ft Modified Container House",
    "condition": "New, Built to Order",
    "price": 13038,
    "sizeLabel": "20ft",
    "typeLabel": "container home",
    "image": "/images/atlas-20ft-modified-container-house.webp",
    "gallery": [
      "/images/atlas-g-880-1.webp",
      "/images/atlas-g-880-2.webp",
      "/images/atlas-g-880-3.webp",
      "/images/atlas-g-880-4.webp"
    ],
    "features": [
      {
        "label": "Prefab Container Build",
        "detail": "Built off site, so installation on your property is quicker than a standard build."
      },
      {
        "label": "Insulated Living Space",
        "detail": "Fitted with insulation and interior finishes as described in the specification."
      },
      {
        "label": "Permits Apply",
        "detail": "Local zoning and building codes decide where it can be placed. Check with your planning office."
      }
    ],
    "bestFor": [
      "Tiny and guest homes",
      "Short-term rentals",
      "Accessory dwellings (check permits)"
    ],
    "related": [
      "luxury-3-bedroom-prefabricated-modular-container-home-villa",
      "luxury-1bhk-duplex-container-home-with-spacious-outdoor-deck",
      "4-bedroom-2-story-luxury-modular-container-home-villa"
    ],
    "kw": "modified shipping container",
    "vol": "390",
    "kd": "0",
    "h1": "Modified Shipping Container: 20ft Modified Container House"
  },
  {
    "description": [
      "If you are looking for a shipping container with bathroom, the 40ft Modified Container House is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $35,100 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include a bathroom. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this shipping container with bathroom",
    "metaPhrase": "a shipping container with bathroom",
    "summary": "The 40ft Modified Container House is a shipping container with bathroom, with a bathroom. From $35,100, sales only.",
    "slug": "40ft-modified-container-house",
    "categoryPath": "/shipping-container-homes-for-sale/",
    "name": "40ft Modified Container House",
    "shortName": "40ft Modified Container House",
    "condition": "New, Built to Order",
    "price": 35100,
    "sizeLabel": "40ft",
    "typeLabel": "container home",
    "image": "/images/atlas-40ft-modified-container-house.webp",
    "gallery": [
      "/images/atlas-g-869-1.webp",
      "/images/atlas-g-869-2.webp",
      "/images/atlas-g-869-3.webp",
      "/images/atlas-g-869-4.webp"
    ],
    "features": [
      {
        "label": "Prefab Container Build",
        "detail": "Built off site, so installation on your property is quicker than a standard build."
      },
      {
        "label": "Insulated Living Space",
        "detail": "Fitted with insulation and interior finishes as described in the specification."
      },
      {
        "label": "Permits Apply",
        "detail": "Local zoning and building codes decide where it can be placed. Check with your planning office."
      }
    ],
    "bestFor": [
      "Tiny and guest homes",
      "Short-term rentals",
      "Accessory dwellings (check permits)"
    ],
    "related": [
      "luxury-3-bedroom-prefabricated-modular-container-home-villa",
      "luxury-1bhk-duplex-container-home-with-spacious-outdoor-deck",
      "4-bedroom-2-story-luxury-modular-container-home-villa"
    ],
    "kw": "shipping container with bathroom",
    "vol": "320",
    "kd": "0",
    "h1": "Shipping Container with Bathroom: 40ft Modified Container House"
  },
  {
    "description": [
      "If you are looking for a two story container home, the 2-Story Shipping Container Home with Rooftop Deck is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $17,000 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include an outdoor deck or balcony, a two-storey layout. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this two story container home",
    "metaPhrase": "a two story container home",
    "summary": "The 2-Story Shipping Container Home with Rooftop Deck is a two story container home, with an outdoor deck or balcony, a two-storey layout. From $17,000, sales only.",
    "slug": "2-story-shipping-container-home-with-rooftop-deck",
    "categoryPath": "/shipping-container-homes-for-sale/",
    "name": "2-Story Shipping Container Home with Rooftop Deck",
    "shortName": "2-Story Shipping Container Home",
    "condition": "New, Built to Order",
    "price": 17000,
    "sizeLabel": "container home",
    "typeLabel": "container home",
    "image": "/images/atlas-2-story-shipping-container-home-with-rooftop-deck.webp",
    "gallery": [
      "/images/atlas-g-155-1.webp",
      "/images/atlas-g-155-3.webp"
    ],
    "features": [
      {
        "label": "Prefab Container Build",
        "detail": "Built off site, so installation on your property is quicker than a standard build."
      },
      {
        "label": "Insulated Living Space",
        "detail": "Fitted with insulation and interior finishes as described in the specification."
      },
      {
        "label": "Permits Apply",
        "detail": "Local zoning and building codes decide where it can be placed. Check with your planning office."
      }
    ],
    "bestFor": [
      "Tiny and guest homes",
      "Short-term rentals",
      "Accessory dwellings (check permits)"
    ],
    "related": [
      "luxury-3-bedroom-prefabricated-modular-container-home-villa",
      "luxury-1bhk-duplex-container-home-with-spacious-outdoor-deck",
      "4-bedroom-2-story-luxury-modular-container-home-villa"
    ],
    "kw": "two story container home",
    "vol": "880",
    "kd": "0",
    "h1": "Two Story Container Home: 2-Story Shipping Container Home with Rooftop Deck"
  },
  {
    "description": [
      "If you are looking for an office container house, the 20ft Custom Container Office & Tiny Home is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $10,000 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include extra height (9ft 6in), large windows. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this office container house",
    "metaPhrase": "an office container house",
    "summary": "The 20ft Custom Container Office & Tiny Home is an office container house, with extra height (9ft 6in), large windows. From $10,000, sales only.",
    "slug": "20ft-custom-container-office-and-tiny-home",
    "categoryPath": "/shipping-container-offices/",
    "name": "20ft Custom Container Office & Tiny Home",
    "shortName": "20ft Custom Container Office & Tiny Home",
    "condition": "New, Built to Order",
    "price": 10000,
    "sizeLabel": "20ft",
    "typeLabel": "container building",
    "image": "/images/atlas-20ft-custom-container-office-and-tiny-home.webp",
    "gallery": [
      "/images/atlas-g-150-1.webp",
      "/images/atlas-g-150-2.webp",
      "/images/atlas-g-150-3.webp"
    ],
    "features": [
      {
        "label": "Ready to Work In",
        "detail": "Fitted out as a workspace, with the equipment listed on the spec sheet."
      },
      {
        "label": "Insulated Steel Shell",
        "detail": "A steel container structure with insulation for year-round use."
      },
      {
        "label": "Portable",
        "detail": "Moves by flatbed and can be relocated if your plans change."
      }
    ],
    "bestFor": [
      "Job-site offices",
      "Cafes and pop-up businesses",
      "Backyard workspaces"
    ],
    "related": [
      "21ft-x-8ft-custom-cabin-office-canteen",
      "modified-20ft-container-office-with-glass-door-and-ac",
      "7ft-x-7ft-shipping-container-office"
    ],
    "kw": "office container house",
    "vol": "110",
    "kd": "14",
    "h1": "Office Container House: 20ft Custom Container Office & Tiny Home"
  },
  {
    "description": [
      "If you are looking for an off grid container home, the 20ft Pre-Assembled Container Home is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $8,999 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include a kitchen, large windows, off-grid options. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this off grid container home",
    "metaPhrase": "an off grid container home",
    "summary": "The 20ft Pre-Assembled Container Home is an off grid container home, with a kitchen, large windows, off-grid options. From $8,999, sales only.",
    "slug": "20ft-pre-assembled-container-home",
    "categoryPath": "/shipping-container-homes-for-sale/",
    "name": "20ft Pre-Assembled Container Home",
    "shortName": "20ft Pre-Assembled Container Home",
    "condition": "New, Built to Order",
    "price": 8999,
    "sizeLabel": "20ft",
    "typeLabel": "container home",
    "image": "/images/atlas-20ft-pre-assembled-container-home.webp",
    "gallery": [
      "/images/atlas-g-145-1.webp",
      "/images/atlas-g-145-2.webp",
      "/images/atlas-g-145-3.webp"
    ],
    "features": [
      {
        "label": "Prefab Container Build",
        "detail": "Built off site, so installation on your property is quicker than a standard build."
      },
      {
        "label": "Insulated Living Space",
        "detail": "Fitted with insulation and interior finishes as described in the specification."
      },
      {
        "label": "Permits Apply",
        "detail": "Local zoning and building codes decide where it can be placed. Check with your planning office."
      }
    ],
    "bestFor": [
      "Tiny and guest homes",
      "Short-term rentals",
      "Accessory dwellings (check permits)"
    ],
    "related": [
      "luxury-3-bedroom-prefabricated-modular-container-home-villa",
      "luxury-1bhk-duplex-container-home-with-spacious-outdoor-deck",
      "4-bedroom-2-story-luxury-modular-container-home-villa"
    ],
    "kw": "off grid container home",
    "vol": "1000",
    "kd": "2",
    "h1": "Off Grid Container Home: 20ft Pre-Assembled Container Home"
  },
  {
    "description": [
      "If you are looking for a shipping container concession stand, the 21ft x 8ft Custom Cabin Office / Canteen is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $9,090 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include insulated walls, large windows. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this shipping container concession stand",
    "metaPhrase": "a shipping container concession stand",
    "summary": "The 21ft x 8ft Custom Cabin Office / Canteen is a shipping container concession stand, with insulated walls, large windows. From $9,090, sales only.",
    "slug": "21ft-x-8ft-custom-cabin-office-canteen",
    "categoryPath": "/shipping-container-offices/",
    "name": "21ft x 8ft Custom Cabin Office / Canteen",
    "shortName": "21ft x 8ft Custom Cabin Office / Canteen",
    "condition": "New, Built to Order",
    "price": 9090,
    "sizeLabel": "21ft",
    "typeLabel": "container building",
    "image": "/images/atlas-21ft-x-8ft-custom-cabin-office-canteen.webp",
    "gallery": [
      "/images/atlas-g-1378-1.webp",
      "/images/atlas-g-1378-2.webp",
      "/images/atlas-g-1378-3.webp",
      "/images/atlas-g-1378-4.webp"
    ],
    "features": [
      {
        "label": "Ready to Work In",
        "detail": "Fitted out as a workspace, with the equipment listed on the spec sheet."
      },
      {
        "label": "Insulated Steel Shell",
        "detail": "A steel container structure with insulation for year-round use."
      },
      {
        "label": "Portable",
        "detail": "Moves by flatbed and can be relocated if your plans change."
      }
    ],
    "bestFor": [
      "Job-site offices",
      "Cafes and pop-up businesses",
      "Backyard workspaces"
    ],
    "related": [
      "20ft-custom-container-office-and-tiny-home",
      "modified-20ft-container-office-with-glass-door-and-ac",
      "7ft-x-7ft-shipping-container-office"
    ],
    "kw": "shipping container concession stand",
    "vol": "110",
    "kd": "0",
    "h1": "Shipping Container Concession Stand: 21ft x 8ft Custom Cabin Office / Canteen"
  },
  {
    "description": [
      "If you are looking for a shipping container office conversion, the Converted 40ft Shipping Container is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $7,849 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include insulated walls, heating, large windows, LED lighting. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this shipping container office conversion",
    "metaPhrase": "a shipping container office conversion",
    "summary": "The Converted 40ft Shipping Container is a shipping container office conversion, with insulated walls, heating, large windows. From $7,849, sales only.",
    "slug": "converted-40ft-shipping-container",
    "categoryPath": "/40ft-shipping-containers-for-sale/",
    "name": "Converted 40ft Shipping Container",
    "shortName": "Converted 40ft Shipping Container",
    "condition": "New",
    "price": 7849,
    "sizeLabel": "40ft",
    "typeLabel": "shipping container",
    "image": "/images/atlas-converted-40ft-shipping-container.webp",
    "gallery": [
      "/images/atlas-g-1357-1.webp",
      "/images/atlas-g-1357-2.webp",
      "/images/atlas-g-1357-3.webp",
      "/images/atlas-g-1357-4.webp"
    ],
    "features": [
      {
        "label": "Steel Container Build",
        "detail": "Corten steel shell with ISO corner castings, suited to storage, transport or conversion."
      },
      {
        "label": "Secure Doors",
        "detail": "Lockable door gear to protect what you store."
      },
      {
        "label": "Delivered in the Lower 48",
        "detail": "We arrange flatbed or tilt-bed delivery to your site."
      }
    ],
    "bestFor": [
      "Secure storage",
      "Job-site and farm use",
      "Conversion projects"
    ],
    "related": [
      "used-40ft-shipping-container",
      "40ft-new-shipping-container",
      "40ft-storage-container-with-roll-up-side-doors"
    ],
    "kw": "shipping container office conversion",
    "vol": "170",
    "kd": "0",
    "h1": "Shipping Container Office Conversion: Converted 40ft Shipping Container"
  },
  {
    "description": [
      "If you are looking for a 20ft container office, the Modified 20ft container office with Glass door & AC is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $5,549 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include air conditioning, large windows. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this 20ft container office",
    "metaPhrase": "a 20ft container office",
    "summary": "The Modified 20ft container office with Glass door & AC is a 20ft container office, with air conditioning, large windows. From $5,549, sales only.",
    "slug": "modified-20ft-container-office-with-glass-door-and-ac",
    "categoryPath": "/shipping-container-offices/",
    "name": "Modified 20ft container office with Glass door & AC",
    "shortName": "Modified 20ft container office",
    "condition": "New, Built to Order",
    "price": 5549,
    "sizeLabel": "20ft",
    "typeLabel": "container building",
    "image": "/images/atlas-modified-20ft-container-office-with-glass-door-and-ac.webp",
    "gallery": [
      "/images/atlas-g-1313-1.webp",
      "/images/atlas-g-1313-2.webp",
      "/images/atlas-g-1313-3.webp"
    ],
    "features": [
      {
        "label": "Ready to Work In",
        "detail": "Fitted out as a workspace, with the equipment listed on the spec sheet."
      },
      {
        "label": "Insulated Steel Shell",
        "detail": "A steel container structure with insulation for year-round use."
      },
      {
        "label": "Portable",
        "detail": "Moves by flatbed and can be relocated if your plans change."
      }
    ],
    "bestFor": [
      "Job-site offices",
      "Cafes and pop-up businesses",
      "Backyard workspaces"
    ],
    "related": [
      "20ft-custom-container-office-and-tiny-home",
      "21ft-x-8ft-custom-cabin-office-canteen",
      "7ft-x-7ft-shipping-container-office"
    ],
    "kw": "20ft container office",
    "vol": "320",
    "kd": "0"
  },
  {
    "description": [
      "If you are looking for an office pod, the 7ft x 7ft Shipping Container Office is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $2,889 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include insulated walls, air conditioning, off-grid options, LED lighting. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this office pod",
    "metaPhrase": "an office pod",
    "summary": "The 7ft x 7ft Shipping Container Office is an office pod, with insulated walls, air conditioning, off-grid options. From $2,889, sales only.",
    "slug": "7ft-x-7ft-shipping-container-office",
    "categoryPath": "/shipping-container-offices/",
    "name": "7ft x 7ft Shipping Container Office",
    "shortName": "7ft x 7ft Shipping Container Office",
    "condition": "New, Built to Order",
    "price": 2889,
    "sizeLabel": "7ft",
    "typeLabel": "container building",
    "image": "/images/atlas-7ft-x-7ft-shipping-container-office.webp",
    "gallery": [
      "/images/atlas-g-1293-1.webp",
      "/images/atlas-g-1293-2.webp",
      "/images/atlas-g-1293-3.webp",
      "/images/atlas-g-1293-4.webp"
    ],
    "features": [
      {
        "label": "Ready to Work In",
        "detail": "Fitted out as a workspace, with the equipment listed on the spec sheet."
      },
      {
        "label": "Insulated Steel Shell",
        "detail": "A steel container structure with insulation for year-round use."
      },
      {
        "label": "Portable",
        "detail": "Moves by flatbed and can be relocated if your plans change."
      }
    ],
    "bestFor": [
      "Job-site offices",
      "Cafes and pop-up businesses",
      "Backyard workspaces"
    ],
    "related": [
      "20ft-custom-container-office-and-tiny-home",
      "21ft-x-8ft-custom-cabin-office-canteen",
      "modified-20ft-container-office-with-glass-door-and-ac"
    ],
    "kw": "office pod",
    "vol": "5400",
    "kd": "4",
    "h1": "Office Pod: 7ft x 7ft Shipping Container Office"
  },
  {
    "description": [
      "If you are looking for a portable office container, the 10ft ModiBox Portable Office Container is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $3,308 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include insulated walls, air conditioning, LED lighting. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this portable office container",
    "metaPhrase": "a portable office container",
    "summary": "The 10ft ModiBox Portable Office Container is a portable office container, with insulated walls, air conditioning, LED lighting. From $3,308, sales only.",
    "slug": "10ft-modibox-portable-office-container",
    "categoryPath": "/shipping-container-offices/",
    "name": "10ft ModiBox Portable Office Container",
    "shortName": "10ft ModiBox Portable Office Container",
    "condition": "New, Built to Order",
    "price": 3308,
    "sizeLabel": "10ft",
    "typeLabel": "container building",
    "image": "/images/atlas-10ft-modibox-portable-office-container.webp",
    "gallery": [
      "/images/atlas-g-1021-1.webp",
      "/images/atlas-g-1021-2.webp",
      "/images/atlas-g-1021-3.webp",
      "/images/atlas-g-1021-4.webp"
    ],
    "features": [
      {
        "label": "Ready to Work In",
        "detail": "Fitted out as a workspace, with the equipment listed on the spec sheet."
      },
      {
        "label": "Insulated Steel Shell",
        "detail": "A steel container structure with insulation for year-round use."
      },
      {
        "label": "Portable",
        "detail": "Moves by flatbed and can be relocated if your plans change."
      }
    ],
    "bestFor": [
      "Job-site offices",
      "Cafes and pop-up businesses",
      "Backyard workspaces"
    ],
    "related": [
      "20ft-custom-container-office-and-tiny-home",
      "21ft-x-8ft-custom-cabin-office-canteen",
      "modified-20ft-container-office-with-glass-door-and-ac"
    ],
    "kw": "portable office container",
    "vol": "170",
    "kd": "0"
  },
  {
    "description": [
      "If you are looking for a backyard office, the 15ft ModiBox Office is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $2,565 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include insulated walls, large windows. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this backyard office",
    "metaPhrase": "a backyard office",
    "summary": "The 15ft ModiBox Office is a backyard office, with insulated walls, large windows. From $2,565, sales only.",
    "slug": "15ft-modibox-office",
    "categoryPath": "/shipping-container-offices/",
    "name": "15ft ModiBox Office",
    "shortName": "15ft ModiBox Office",
    "condition": "New, Built to Order",
    "price": 2565,
    "sizeLabel": "15ft",
    "typeLabel": "container building",
    "image": "/images/atlas-15ft-modibox-office.webp",
    "gallery": [
      "/images/atlas-g-1014-1.webp",
      "/images/atlas-g-1014-2.webp",
      "/images/atlas-g-1014-3.webp",
      "/images/atlas-g-1014-4.webp"
    ],
    "features": [
      {
        "label": "Ready to Work In",
        "detail": "Fitted out as a workspace, with the equipment listed on the spec sheet."
      },
      {
        "label": "Insulated Steel Shell",
        "detail": "A steel container structure with insulation for year-round use."
      },
      {
        "label": "Portable",
        "detail": "Moves by flatbed and can be relocated if your plans change."
      }
    ],
    "bestFor": [
      "Job-site offices",
      "Cafes and pop-up businesses",
      "Backyard workspaces"
    ],
    "related": [
      "20ft-custom-container-office-and-tiny-home",
      "21ft-x-8ft-custom-cabin-office-canteen",
      "modified-20ft-container-office-with-glass-door-and-ac"
    ],
    "kw": "backyard office",
    "vol": "1900",
    "kd": "15",
    "h1": "Backyard Office: 15ft ModiBox Office"
  },
  {
    "description": [
      "If you are looking for an office shed, the 20ft ModiBox Office is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $3,429 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include insulated walls. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this office shed",
    "metaPhrase": "an office shed",
    "summary": "The 20ft ModiBox Office is an office shed, with insulated walls. From $3,429, sales only.",
    "slug": "20ft-modibox-office",
    "categoryPath": "/shipping-container-offices/",
    "name": "20ft ModiBox Office",
    "shortName": "20ft ModiBox Office",
    "condition": "New, Built to Order",
    "price": 3429,
    "sizeLabel": "20ft",
    "typeLabel": "container building",
    "image": "/images/atlas-20ft-modibox-office.webp",
    "gallery": [
      "/images/atlas-g-1003-1.webp",
      "/images/atlas-g-1003-2.webp",
      "/images/atlas-g-1003-3.webp",
      "/images/atlas-g-1003-4.webp"
    ],
    "features": [
      {
        "label": "Ready to Work In",
        "detail": "Fitted out as a workspace, with the equipment listed on the spec sheet."
      },
      {
        "label": "Insulated Steel Shell",
        "detail": "A steel container structure with insulation for year-round use."
      },
      {
        "label": "Portable",
        "detail": "Moves by flatbed and can be relocated if your plans change."
      }
    ],
    "bestFor": [
      "Job-site offices",
      "Cafes and pop-up businesses",
      "Backyard workspaces"
    ],
    "related": [
      "20ft-custom-container-office-and-tiny-home",
      "21ft-x-8ft-custom-cabin-office-canteen",
      "modified-20ft-container-office-with-glass-door-and-ac"
    ],
    "kw": "office shed",
    "vol": "4400",
    "kd": "17",
    "h1": "Office Shed: 20ft ModiBox Office"
  },
  {
    "description": [
      "If you are looking for a 30 foot shipping container, the 30ft ModiBox Office is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $3,690 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include insulated walls, large windows. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this 30 foot shipping container",
    "metaPhrase": "a 30 foot shipping container",
    "summary": "The 30ft ModiBox Office is a 30 foot shipping container, with insulated walls, large windows. From $3,690, sales only.",
    "slug": "30ft-modibox-office",
    "categoryPath": "/shipping-container-offices/",
    "name": "30ft ModiBox Office",
    "shortName": "30ft ModiBox Office",
    "condition": "New, Built to Order",
    "price": 3690,
    "sizeLabel": "30ft",
    "typeLabel": "container building",
    "image": "/images/atlas-30ft-modibox-office.webp",
    "gallery": [
      "/images/atlas-g-992-1.webp",
      "/images/atlas-g-992-2.webp",
      "/images/atlas-g-992-3.webp",
      "/images/atlas-g-992-4.webp"
    ],
    "features": [
      {
        "label": "Ready to Work In",
        "detail": "Fitted out as a workspace, with the equipment listed on the spec sheet."
      },
      {
        "label": "Insulated Steel Shell",
        "detail": "A steel container structure with insulation for year-round use."
      },
      {
        "label": "Portable",
        "detail": "Moves by flatbed and can be relocated if your plans change."
      }
    ],
    "bestFor": [
      "Job-site offices",
      "Cafes and pop-up businesses",
      "Backyard workspaces"
    ],
    "related": [
      "20ft-custom-container-office-and-tiny-home",
      "21ft-x-8ft-custom-cabin-office-canteen",
      "modified-20ft-container-office-with-glass-door-and-ac"
    ],
    "kw": "30 foot shipping container",
    "vol": "320",
    "kd": "0",
    "h1": "30 Foot Shipping Container: 30ft ModiBox Office"
  },
  {
    "description": [
      "If you are looking for a container shop, the Shipping Container Cafe is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $3,443 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include insulated walls, one-trip condition, large windows. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this container shop",
    "metaPhrase": "a container shop",
    "summary": "The Shipping Container Cafe is a container shop, with insulated walls, one-trip condition, large windows. From $3,443, sales only.",
    "slug": "shipping-container-cafe",
    "categoryPath": "/shipping-container-offices/",
    "name": "Shipping Container Cafe",
    "shortName": "Shipping Container Cafe",
    "condition": "New, Built to Order",
    "price": 3443,
    "sizeLabel": "container building",
    "typeLabel": "container building",
    "image": "/images/atlas-shipping-container-cafe.webp",
    "gallery": [
      "/images/atlas-g-979-1.webp",
      "/images/atlas-g-979-2.webp",
      "/images/atlas-g-979-3.webp",
      "/images/atlas-g-979-4.webp"
    ],
    "features": [
      {
        "label": "Ready to Work In",
        "detail": "Fitted out as a workspace, with the equipment listed on the spec sheet."
      },
      {
        "label": "Insulated Steel Shell",
        "detail": "A steel container structure with insulation for year-round use."
      },
      {
        "label": "Portable",
        "detail": "Moves by flatbed and can be relocated if your plans change."
      }
    ],
    "bestFor": [
      "Job-site offices",
      "Cafes and pop-up businesses",
      "Backyard workspaces"
    ],
    "related": [
      "20ft-custom-container-office-and-tiny-home",
      "21ft-x-8ft-custom-cabin-office-canteen",
      "modified-20ft-container-office-with-glass-door-and-ac"
    ],
    "kw": "container shop",
    "vol": "1300",
    "kd": "9",
    "h1": "Container Shop: Shipping Container Cafe"
  },
  {
    "description": [
      "If you are looking for a mobile office container, the 20ft Mobile Office Container is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $3,767 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include insulated walls, air conditioning, extra height (9ft 6in), large windows, LED lighting. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this mobile office container",
    "metaPhrase": "a mobile office container",
    "summary": "The 20ft Mobile Office Container is a mobile office container, with insulated walls, air conditioning, extra height (9ft 6in). From $3,767, sales only.",
    "slug": "20ft-mobile-office-container",
    "categoryPath": "/shipping-container-offices/",
    "name": "20ft Mobile Office Container",
    "shortName": "20ft Mobile Office Container",
    "condition": "New, Built to Order",
    "price": 3767,
    "sizeLabel": "20ft",
    "typeLabel": "container building",
    "image": "/images/atlas-20ft-mobile-office-container.webp",
    "gallery": [
      "/images/atlas-g-903-1.webp",
      "/images/atlas-g-903-2.webp",
      "/images/atlas-g-903-3.webp",
      "/images/atlas-g-903-4.webp"
    ],
    "features": [
      {
        "label": "Ready to Work In",
        "detail": "Fitted out as a workspace, with the equipment listed on the spec sheet."
      },
      {
        "label": "Insulated Steel Shell",
        "detail": "A steel container structure with insulation for year-round use."
      },
      {
        "label": "Portable",
        "detail": "Moves by flatbed and can be relocated if your plans change."
      }
    ],
    "bestFor": [
      "Job-site offices",
      "Cafes and pop-up businesses",
      "Backyard workspaces"
    ],
    "related": [
      "20ft-custom-container-office-and-tiny-home",
      "21ft-x-8ft-custom-cabin-office-canteen",
      "modified-20ft-container-office-with-glass-door-and-ac"
    ],
    "kw": "mobile office container",
    "vol": "210",
    "kd": "5"
  },
  {
    "description": [
      "If you are looking for a portable office, the 20ft Shipping Container Mobile Office is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $2,997 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include insulated walls, large windows. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this portable office for sale",
    "metaPhrase": "a portable office for sale",
    "summary": "The 20ft Shipping Container Mobile Office is a portable office for sale, with insulated walls, large windows. From $2,997, sales only.",
    "slug": "20ft-shipping-container-mobile-office",
    "categoryPath": "/shipping-container-offices/",
    "name": "20ft Shipping Container Mobile Office",
    "shortName": "20ft Shipping Container Mobile Office",
    "condition": "New, Built to Order",
    "price": 2997,
    "sizeLabel": "20ft",
    "typeLabel": "container building",
    "image": "/images/atlas-20ft-shipping-container-mobile-office.webp",
    "gallery": [
      "/images/atlas-g-888-3.webp",
      "/images/atlas-g-888-4.webp"
    ],
    "features": [
      {
        "label": "Ready to Work In",
        "detail": "Fitted out as a workspace, with the equipment listed on the spec sheet."
      },
      {
        "label": "Insulated Steel Shell",
        "detail": "A steel container structure with insulation for year-round use."
      },
      {
        "label": "Portable",
        "detail": "Moves by flatbed and can be relocated if your plans change."
      }
    ],
    "bestFor": [
      "Job-site offices",
      "Cafes and pop-up businesses",
      "Backyard workspaces"
    ],
    "related": [
      "20ft-custom-container-office-and-tiny-home",
      "21ft-x-8ft-custom-cabin-office-canteen",
      "modified-20ft-container-office-with-glass-door-and-ac"
    ],
    "kw": "portable office for sale",
    "vol": "170",
    "kd": "0",
    "h1": "Portable Office for Sale: 20ft Shipping Container Mobile Office"
  },
  {
    "description": [
      "If you are looking for a shipping container conversion, the 20ft High Cube Custom Shipping Container Conversion is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $6,849 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include insulated walls, roll-up doors, extra height (9ft 6in), large windows. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this shipping container conversion",
    "metaPhrase": "a shipping container conversion",
    "summary": "The 20ft High Cube Custom Shipping Container Conversion is a shipping container conversion, with insulated walls, roll-up doors, extra height (9ft 6in). From $6,849, sales only.",
    "slug": "20ft-high-cube-custom-shipping-container-conversion",
    "categoryPath": "/20ft-shipping-containers-for-sale/",
    "name": "20ft High Cube Custom Shipping Container Conversion",
    "shortName": "20ft High Cube Custom Shipping",
    "condition": "New / One-Trip",
    "price": 6849,
    "sizeLabel": "20ft",
    "typeLabel": "shipping container",
    "image": "/images/atlas-20ft-high-cube-custom-shipping-container-conversion.webp",
    "gallery": [
      "/images/atlas-g-171-1.webp",
      "/images/atlas-g-171-2.webp",
      "/images/atlas-g-171-3.webp",
      "/images/atlas-g-171-4.webp"
    ],
    "features": [
      {
        "label": "Steel Container Build",
        "detail": "Corten steel shell with ISO corner castings, suited to storage, transport or conversion."
      },
      {
        "label": "Secure Doors",
        "detail": "Lockable door gear to protect what you store."
      },
      {
        "label": "Delivered in the Lower 48",
        "detail": "We arrange flatbed or tilt-bed delivery to your site."
      }
    ],
    "bestFor": [
      "Secure storage",
      "Job-site and farm use",
      "Conversion projects"
    ],
    "related": [
      "20ft-custom-shipping-container-conversion",
      "20ft-used-shipping-container-1091",
      "20ft-once-used-shipping-container"
    ],
    "kw": "shipping container conversion",
    "vol": "390",
    "kd": "7"
  },
  {
    "description": [
      "If you are looking for a custom shipping container, the 20ft Custom Shipping Container Conversion is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $9,045 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include insulated walls, roll-up doors, extra height (9ft 6in), large windows. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this custom shipping container",
    "metaPhrase": "a custom shipping container",
    "summary": "The 20ft Custom Shipping Container Conversion is a custom shipping container, with insulated walls, roll-up doors, extra height (9ft 6in). From $9,045, sales only.",
    "slug": "20ft-custom-shipping-container-conversion",
    "categoryPath": "/20ft-shipping-containers-for-sale/",
    "name": "20ft Custom Shipping Container Conversion",
    "shortName": "20ft Custom Shipping Container Conversion",
    "condition": "New / One-Trip",
    "price": 9045,
    "sizeLabel": "20ft",
    "typeLabel": "shipping container",
    "image": "/images/atlas-20ft-custom-shipping-container-conversion.webp",
    "gallery": [
      "/images/atlas-g-140-1.webp",
      "/images/atlas-g-140-2.webp",
      "/images/atlas-g-140-3.webp"
    ],
    "features": [
      {
        "label": "Steel Container Build",
        "detail": "Corten steel shell with ISO corner castings, suited to storage, transport or conversion."
      },
      {
        "label": "Secure Doors",
        "detail": "Lockable door gear to protect what you store."
      },
      {
        "label": "Delivered in the Lower 48",
        "detail": "We arrange flatbed or tilt-bed delivery to your site."
      }
    ],
    "bestFor": [
      "Secure storage",
      "Job-site and farm use",
      "Conversion projects"
    ],
    "related": [
      "20ft-high-cube-custom-shipping-container-conversion",
      "20ft-used-shipping-container-1091",
      "20ft-once-used-shipping-container"
    ],
    "kw": "custom shipping container",
    "vol": "590",
    "kd": "14"
  },
  {
    "description": [
      "If you are looking for a shipping container swimming pool, the 40ft Shipping Container Pool is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $9,995 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include insulated walls, extra height (9ft 6in), LED lighting. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this shipping container swimming pool",
    "metaPhrase": "a shipping container swimming pool",
    "summary": "The 40ft Shipping Container Pool is a shipping container swimming pool, with insulated walls, extra height (9ft 6in), LED lighting. From $9,995, sales only.",
    "slug": "40ft-shipping-container-pool",
    "categoryPath": "/shipping-container-pools/",
    "name": "40ft Shipping Container Pool",
    "shortName": "40ft Shipping Container Pool",
    "condition": "New, Built to Order",
    "price": 9995,
    "sizeLabel": "40ft",
    "typeLabel": "container pool",
    "image": "/images/atlas-40ft-shipping-container-pool.webp",
    "gallery": [
      "/images/atlas-g-1285-1.webp",
      "/images/atlas-g-1285-2.webp",
      "/images/atlas-g-1285-3.webp",
      "/images/atlas-g-1285-4.webp"
    ],
    "features": [
      {
        "label": "Steel Container Shell",
        "detail": "A reinforced steel container converted into a pool."
      },
      {
        "label": "Delivered Ready to Place",
        "detail": "Arrives complete and sets onto a prepared level pad."
      },
      {
        "label": "Backyard Centrepiece",
        "detail": "A compact pool option for small and medium yards."
      }
    ],
    "bestFor": [
      "Backyard pools",
      "Rental and resort properties",
      "Small-space swimming"
    ],
    "related": [
      "20ft-shipping-container-swimming-pool-with-convenient-side-staircase",
      "20ft-portable-container-swimming-pool",
      "20ft-mobile-foldable-fully-automatic-container-swimming-pool"
    ],
    "kw": "shipping container swimming pool",
    "vol": "1300",
    "kd": "9",
    "h1": "Shipping Container Swimming Pool: 40ft Shipping Container Pool"
  },
  {
    "description": [
      "If you are looking for a prefab container pool, the 20ft Shipping Container Swimming Pool with Convenient Side Staircase is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $6,500 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include heating, LED lighting. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this prefab container pool",
    "metaPhrase": "a prefab container pool",
    "summary": "The 20ft Shipping Container Swimming Pool with Convenient Side Staircase is a prefab container pool, with heating, LED lighting. From $6,500, sales only.",
    "slug": "20ft-shipping-container-swimming-pool-with-convenient-side-staircase",
    "categoryPath": "/shipping-container-pools/",
    "name": "20ft Shipping Container Swimming Pool with Convenient Side Staircase",
    "shortName": "20ft Shipping Container Swimming Pool",
    "condition": "New, Built to Order",
    "price": 6500,
    "sizeLabel": "20ft",
    "typeLabel": "container pool",
    "image": "/images/atlas-20ft-shipping-container-swimming-pool-with-convenient-side-s.webp",
    "gallery": [
      "/images/atlas-g-1274-1.webp",
      "/images/atlas-g-1274-2.webp",
      "/images/atlas-g-1274-3.webp",
      "/images/atlas-g-1274-4.webp"
    ],
    "features": [
      {
        "label": "Steel Container Shell",
        "detail": "A reinforced steel container converted into a pool."
      },
      {
        "label": "Delivered Ready to Place",
        "detail": "Arrives complete and sets onto a prepared level pad."
      },
      {
        "label": "Backyard Centrepiece",
        "detail": "A compact pool option for small and medium yards."
      }
    ],
    "bestFor": [
      "Backyard pools",
      "Rental and resort properties",
      "Small-space swimming"
    ],
    "related": [
      "40ft-shipping-container-pool",
      "20ft-portable-container-swimming-pool",
      "20ft-mobile-foldable-fully-automatic-container-swimming-pool"
    ],
    "kw": "prefab container pool",
    "vol": "140",
    "kd": "10",
    "h1": "Prefab Container Pool: 20ft Shipping Container Swimming Pool with Convenient Side Staircase"
  },
  {
    "description": [
      "If you are looking for a portable pool, the 20ft Portable Container Swimming Pool is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $6,450 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include heating, an outdoor deck or balcony, LED lighting. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this portable pool",
    "metaPhrase": "a portable pool",
    "summary": "The 20ft Portable Container Swimming Pool is a portable pool, with heating, an outdoor deck or balcony, LED lighting. From $6,450, sales only.",
    "slug": "20ft-portable-container-swimming-pool",
    "categoryPath": "/shipping-container-pools/",
    "name": "20ft Portable Container Swimming Pool",
    "shortName": "20ft Portable Container Swimming Pool",
    "condition": "New, Built to Order",
    "price": 6450,
    "sizeLabel": "20ft",
    "typeLabel": "container pool",
    "image": "/images/atlas-20ft-portable-container-swimming-pool.webp",
    "gallery": [
      "/images/atlas-g-1257-1.webp",
      "/images/atlas-g-1257-2.webp",
      "/images/atlas-g-1257-3.webp",
      "/images/atlas-g-1257-4.webp"
    ],
    "features": [
      {
        "label": "Steel Container Shell",
        "detail": "A reinforced steel container converted into a pool."
      },
      {
        "label": "Delivered Ready to Place",
        "detail": "Arrives complete and sets onto a prepared level pad."
      },
      {
        "label": "Backyard Centrepiece",
        "detail": "A compact pool option for small and medium yards."
      }
    ],
    "bestFor": [
      "Backyard pools",
      "Rental and resort properties",
      "Small-space swimming"
    ],
    "related": [
      "40ft-shipping-container-pool",
      "20ft-shipping-container-swimming-pool-with-convenient-side-staircase",
      "20ft-mobile-foldable-fully-automatic-container-swimming-pool"
    ],
    "kw": "portable pool",
    "vol": "2900",
    "kd": "1"
  },
  {
    "description": [
      "If you are looking for a modular pool, the 20ft Foldable Container Swimming Pool is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $6,900 is the depot price, and delivery is quoted for your ZIP code.",
      "Full specifications are confirmed on your quote. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this modular pool",
    "metaPhrase": "a modular pool",
    "summary": "The 20ft Foldable Container Swimming Pool is a modular pool. From $6,900, sales only.",
    "slug": "20ft-mobile-foldable-fully-automatic-container-swimming-pool",
    "categoryPath": "/shipping-container-pools/",
    "name": "20ft Foldable Container Swimming Pool",
    "shortName": "20ft Foldable Container Pool",
    "condition": "New, Built to Order",
    "price": 6900,
    "sizeLabel": "20ft",
    "typeLabel": "container pool",
    "image": "/images/atlas-20ft-mobile-foldable-fully-automatic-container-swimming-pool.webp",
    "gallery": [],
    "features": [
      {
        "label": "Steel Container Shell",
        "detail": "A reinforced steel container converted into a pool."
      },
      {
        "label": "Delivered Ready to Place",
        "detail": "Arrives complete and sets onto a prepared level pad."
      },
      {
        "label": "Backyard Centrepiece",
        "detail": "A compact pool option for small and medium yards."
      }
    ],
    "bestFor": [
      "Backyard pools",
      "Rental and resort properties",
      "Small-space swimming"
    ],
    "related": [
      "40ft-shipping-container-pool",
      "20ft-shipping-container-swimming-pool-with-convenient-side-staircase",
      "20ft-portable-container-swimming-pool"
    ],
    "kw": "modular pool",
    "vol": "2400",
    "kd": "0",
    "h1": "Modular Pool: 20ft Foldable Container Swimming Pool"
  },
  {
    "description": [
      "If you are looking for a pool with a glass wall, the 20ft Luxury Container Swimming Pool with Glass Viewing Panel is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $23,000 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include large windows. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this pool with a glass wall",
    "metaPhrase": "a pool with a glass wall",
    "summary": "The 20ft Luxury Container Swimming Pool with Glass Viewing Panel is a pool with a glass wall, with large windows. From $23,000, sales only.",
    "slug": "20ft-luxury-container-swimming-pool-with-glass-viewing-panel",
    "categoryPath": "/shipping-container-pools/",
    "name": "20ft Luxury Container Swimming Pool with Glass Viewing Panel",
    "shortName": "20ft Luxury Container Swimming Pool",
    "condition": "New, Built to Order",
    "price": 23000,
    "sizeLabel": "20ft",
    "typeLabel": "container pool",
    "image": "/images/atlas-20ft-luxury-container-swimming-pool-with-glass-viewing-panel.webp",
    "gallery": [
      "/images/atlas-g-1239-1.webp",
      "/images/atlas-g-1239-2.webp",
      "/images/atlas-g-1239-3.webp",
      "/images/atlas-g-1239-4.webp"
    ],
    "features": [
      {
        "label": "Steel Container Shell",
        "detail": "A reinforced steel container converted into a pool."
      },
      {
        "label": "Delivered Ready to Place",
        "detail": "Arrives complete and sets onto a prepared level pad."
      },
      {
        "label": "Backyard Centrepiece",
        "detail": "A compact pool option for small and medium yards."
      }
    ],
    "bestFor": [
      "Backyard pools",
      "Rental and resort properties",
      "Small-space swimming"
    ],
    "related": [
      "40ft-shipping-container-pool",
      "20ft-shipping-container-swimming-pool-with-convenient-side-staircase",
      "20ft-portable-container-swimming-pool"
    ],
    "kw": "pool with glass wall",
    "vol": "260",
    "kd": "0",
    "h1": "Pool with Glass Wall: 20ft Luxury Container Swimming Pool with Glass Viewing Panel"
  },
  {
    "description": [
      "If you are looking for a 40 foot container swimming pool, the 12M / 40ft Portable Container Swimming Pool is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $14,700 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include heating, an outdoor deck or balcony, large windows. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this 40 foot container swimming pool",
    "metaPhrase": "a 40 foot container swimming pool",
    "summary": "The 12M / 40ft Portable Container Swimming Pool is a 40 foot container swimming pool, with heating, an outdoor deck or balcony, large windows. From $14,700, sales only.",
    "slug": "12m-40ft-portable-container-swimming-pool",
    "categoryPath": "/shipping-container-pools/",
    "name": "12M / 40ft Portable Container Swimming Pool",
    "shortName": "12M / 40ft Portable Container Swimming Pool",
    "condition": "New, Built to Order",
    "price": 14700,
    "sizeLabel": "40ft",
    "typeLabel": "container pool",
    "image": "/images/atlas-12m-40ft-portable-container-swimming-pool.webp",
    "gallery": [
      "/images/atlas-g-1222-1.webp",
      "/images/atlas-g-1222-2.webp",
      "/images/atlas-g-1222-3.webp",
      "/images/atlas-g-1222-4.webp"
    ],
    "features": [
      {
        "label": "Steel Container Shell",
        "detail": "A reinforced steel container converted into a pool."
      },
      {
        "label": "Delivered Ready to Place",
        "detail": "Arrives complete and sets onto a prepared level pad."
      },
      {
        "label": "Backyard Centrepiece",
        "detail": "A compact pool option for small and medium yards."
      }
    ],
    "bestFor": [
      "Backyard pools",
      "Rental and resort properties",
      "Small-space swimming"
    ],
    "related": [
      "40ft-shipping-container-pool",
      "20ft-shipping-container-swimming-pool-with-convenient-side-staircase",
      "20ft-portable-container-swimming-pool"
    ],
    "kw": "40 foot container swimming pool",
    "vol": "320",
    "kd": "0"
  },
  {
    "description": [
      "If you are looking for a 10ft shipping container, the 10ft Used Shipping Container is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $1,575 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include roll-up doors, lockbox protection. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this 10ft shipping container",
    "metaPhrase": "a 10ft shipping container",
    "summary": "The 10ft Used Shipping Container is a 10ft shipping container, with roll-up doors, lockbox protection. From $1,575, sales only.",
    "slug": "10ft-used-shipping-container-1132",
    "categoryPath": "/10ft-shipping-containers-for-sale/",
    "name": "10ft Used Shipping Container",
    "shortName": "10ft Used Shipping Container",
    "condition": "Used",
    "price": 1575,
    "sizeLabel": "10ft",
    "typeLabel": "shipping container",
    "image": "/images/atlas-10ft-used-shipping-container-1132.webp",
    "gallery": [],
    "features": [
      {
        "label": "Steel Container Build",
        "detail": "Corten steel shell with ISO corner castings, suited to storage, transport or conversion."
      },
      {
        "label": "Secure Doors",
        "detail": "Lockable door gear to protect what you store."
      },
      {
        "label": "Delivered in the Lower 48",
        "detail": "We arrange flatbed or tilt-bed delivery to your site."
      }
    ],
    "bestFor": [
      "Secure storage",
      "Job-site and farm use",
      "Conversion projects"
    ],
    "related": [
      "new-10ft-shipping-container",
      "10-hc-used-container-with-rollup-door",
      "10ft-high-cube-shipping-container"
    ],
    "kw": "10ft shipping container",
    "vol": "1900",
    "kd": "0"
  },
  {
    "description": [
      "If you are looking for a 10ft container, the New 10ft Shipping Container is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $1,755 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include roll-up doors, lockbox protection. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this 10ft container for sale",
    "metaPhrase": "a 10ft container for sale",
    "summary": "The New 10ft Shipping Container is a 10ft container for sale, with roll-up doors, lockbox protection. From $1,755, sales only.",
    "slug": "new-10ft-shipping-container",
    "categoryPath": "/10ft-shipping-containers-for-sale/",
    "name": "New 10ft Shipping Container",
    "shortName": "New 10ft Shipping Container",
    "condition": "New / One-Trip",
    "price": 1755,
    "sizeLabel": "10ft",
    "typeLabel": "shipping container",
    "image": "/images/atlas-new-10ft-shipping-container.webp",
    "gallery": [],
    "features": [
      {
        "label": "Steel Container Build",
        "detail": "Corten steel shell with ISO corner castings, suited to storage, transport or conversion."
      },
      {
        "label": "Secure Doors",
        "detail": "Lockable door gear to protect what you store."
      },
      {
        "label": "Delivered in the Lower 48",
        "detail": "We arrange flatbed or tilt-bed delivery to your site."
      }
    ],
    "bestFor": [
      "Secure storage",
      "Job-site and farm use",
      "Conversion projects"
    ],
    "related": [
      "10ft-used-shipping-container-1132",
      "10-hc-used-container-with-rollup-door",
      "10ft-high-cube-shipping-container"
    ],
    "kw": "10ft container for sale",
    "vol": "110",
    "kd": "0",
    "h1": "New 10ft Shipping Container for Sale"
  },
  {
    "description": [
      "If you are looking for a 10x8 storage container, the 10' HC Used Container With Rollup Door is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $1,397 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include roll-up doors, extra height (9ft 6in). Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this 10x8 storage container",
    "metaPhrase": "a 10x8 storage container",
    "summary": "The 10' HC Used Container With Rollup Door is a 10x8 storage container, with roll-up doors, extra height (9ft 6in). From $1,397, sales only.",
    "slug": "10-hc-used-container-with-rollup-door",
    "categoryPath": "/10ft-shipping-containers-for-sale/",
    "name": "10' HC Used Container With Rollup Door",
    "shortName": "10' HC Used Container With Rollup Door",
    "condition": "Used",
    "price": 1397,
    "sizeLabel": "shipping container",
    "typeLabel": "shipping container",
    "image": "/images/atlas-10-hc-used-container-with-rollup-door.webp",
    "gallery": [
      "/images/atlas-g-914-2.webp",
      "/images/atlas-g-914-3.webp",
      "/images/atlas-g-914-4.webp"
    ],
    "features": [
      {
        "label": "Steel Container Build",
        "detail": "Corten steel shell with ISO corner castings, suited to storage, transport or conversion."
      },
      {
        "label": "Secure Doors",
        "detail": "Lockable door gear to protect what you store."
      },
      {
        "label": "Delivered in the Lower 48",
        "detail": "We arrange flatbed or tilt-bed delivery to your site."
      }
    ],
    "bestFor": [
      "Secure storage",
      "Job-site and farm use",
      "Conversion projects"
    ],
    "related": [
      "10ft-used-shipping-container-1132",
      "new-10ft-shipping-container",
      "10ft-high-cube-shipping-container"
    ],
    "kw": "10x8 storage container",
    "vol": "110",
    "kd": "0",
    "h1": "10x8 Storage Container: 10' HC Used Container With Rollup Door"
  },
  {
    "description": [
      "If you are looking for a small conex box, the 10ft High Cube Shipping Container is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $1,485 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include extra height (9ft 6in). Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this small conex box",
    "metaPhrase": "a small conex box",
    "summary": "The 10ft High Cube Shipping Container is a small conex box, with extra height (9ft 6in). From $1,485, sales only.",
    "slug": "10ft-high-cube-shipping-container",
    "categoryPath": "/10ft-shipping-containers-for-sale/",
    "name": "10ft High Cube Shipping Container",
    "shortName": "10ft High Cube Shipping Container",
    "condition": "New",
    "price": 1485,
    "sizeLabel": "10ft",
    "typeLabel": "shipping container",
    "image": "/images/atlas-10ft-high-cube-shipping-container.webp",
    "gallery": [
      "/images/photo-10ft-high-cube-shipping-container.webp",
      "/images/atlas-g-713-1.webp",
      "/images/atlas-g-713-2.webp",
      "/images/atlas-g-713-3.webp",
      "/images/atlas-g-713-4.webp"
    ],
    "features": [
      {
        "label": "Steel Container Build",
        "detail": "Corten steel shell with ISO corner castings, suited to storage, transport or conversion."
      },
      {
        "label": "Secure Doors",
        "detail": "Lockable door gear to protect what you store."
      },
      {
        "label": "Delivered in the Lower 48",
        "detail": "We arrange flatbed or tilt-bed delivery to your site."
      }
    ],
    "bestFor": [
      "Secure storage",
      "Job-site and farm use",
      "Conversion projects"
    ],
    "related": [
      "10ft-used-shipping-container-1132",
      "new-10ft-shipping-container",
      "10-hc-used-container-with-rollup-door"
    ],
    "kw": "small conex box",
    "vol": "480",
    "kd": "0",
    "h1": "Small Conex Box: 10ft High Cube Shipping Container"
  },
  {
    "description": [
      "If you are looking for conex box storage, the 10ft Shipping Container With Roll Up Door is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $1,620 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include roll-up doors. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "Conex box storage: this model",
    "metaPhrase": "conex box storage",
    "summary": "The 10ft Shipping Container With Roll Up Door is built for conex box storage, with roll-up doors. From $1,620, sales only.",
    "slug": "10ft-shipping-container-with-roll-up-door",
    "categoryPath": "/10ft-shipping-containers-for-sale/",
    "name": "10ft Shipping Container With Roll Up Door",
    "shortName": "10ft Shipping Container With Roll Up Door",
    "condition": "New",
    "price": 1620,
    "sizeLabel": "10ft",
    "typeLabel": "shipping container",
    "image": "/images/atlas-10ft-shipping-container-with-roll-up-door.webp",
    "gallery": [
      "/images/atlas-g-708-1.webp",
      "/images/atlas-g-708-2.webp",
      "/images/atlas-g-708-3.webp"
    ],
    "features": [
      {
        "label": "Steel Container Build",
        "detail": "Corten steel shell with ISO corner castings, suited to storage, transport or conversion."
      },
      {
        "label": "Secure Doors",
        "detail": "Lockable door gear to protect what you store."
      },
      {
        "label": "Delivered in the Lower 48",
        "detail": "We arrange flatbed or tilt-bed delivery to your site."
      }
    ],
    "bestFor": [
      "Secure storage",
      "Job-site and farm use",
      "Conversion projects"
    ],
    "related": [
      "10ft-used-shipping-container-1132",
      "new-10ft-shipping-container",
      "10-hc-used-container-with-rollup-door"
    ],
    "kw": "conex box storage",
    "vol": "1000",
    "kd": "14",
    "h1": "Conex Box Storage: 10ft Shipping Container With Roll Up Door"
  },
  {
    "description": [
      "If you are looking for a standard shipping container, the 20ft Used Shipping Container is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $1,895 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include roll-up doors, lockbox protection. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this standard shipping container",
    "metaPhrase": "a standard shipping container",
    "summary": "The 20ft Used Shipping Container is a standard shipping container, with roll-up doors, lockbox protection. From $1,895, sales only.",
    "slug": "20ft-used-shipping-container-1091",
    "categoryPath": "/20ft-shipping-containers-for-sale/",
    "name": "20ft Used Shipping Container",
    "shortName": "20ft Used Shipping Container",
    "condition": "Used",
    "price": 1895,
    "sizeLabel": "20ft",
    "typeLabel": "shipping container",
    "image": "/images/atlas-20ft-used-shipping-container-1091.webp",
    "gallery": [],
    "features": [
      {
        "label": "Steel Container Build",
        "detail": "Corten steel shell with ISO corner castings, suited to storage, transport or conversion."
      },
      {
        "label": "Secure Doors",
        "detail": "Lockable door gear to protect what you store."
      },
      {
        "label": "Delivered in the Lower 48",
        "detail": "We arrange flatbed or tilt-bed delivery to your site."
      }
    ],
    "bestFor": [
      "Secure storage",
      "Job-site and farm use",
      "Conversion projects"
    ],
    "related": [
      "20ft-high-cube-custom-shipping-container-conversion",
      "20ft-custom-shipping-container-conversion",
      "20ft-once-used-shipping-container"
    ],
    "kw": "standard shipping container",
    "vol": "480",
    "kd": "23",
    "h1": "Standard Shipping Container: 20ft Used Shipping Container"
  },
  {
    "description": [
      "If you are looking for a used conex box, the 20ft Once-Used Shipping Container is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $2,475 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include roll-up doors, lockbox protection. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this used conex box for sale",
    "metaPhrase": "a used conex box for sale",
    "summary": "The 20ft Once-Used Shipping Container is a used conex box for sale, with roll-up doors, lockbox protection. From $2,475, sales only.",
    "slug": "20ft-once-used-shipping-container",
    "categoryPath": "/20ft-shipping-containers-for-sale/",
    "name": "20ft Once-Used Shipping Container",
    "shortName": "20ft Once-Used Shipping Container",
    "condition": "Used",
    "price": 2475,
    "sizeLabel": "20ft",
    "typeLabel": "shipping container",
    "image": "/images/atlas-20ft-once-used-shipping-container.webp",
    "gallery": [],
    "features": [
      {
        "label": "Steel Container Build",
        "detail": "Corten steel shell with ISO corner castings, suited to storage, transport or conversion."
      },
      {
        "label": "Secure Doors",
        "detail": "Lockable door gear to protect what you store."
      },
      {
        "label": "Delivered in the Lower 48",
        "detail": "We arrange flatbed or tilt-bed delivery to your site."
      }
    ],
    "bestFor": [
      "Secure storage",
      "Job-site and farm use",
      "Conversion projects"
    ],
    "related": [
      "20ft-high-cube-custom-shipping-container-conversion",
      "20ft-custom-shipping-container-conversion",
      "20ft-used-shipping-container-1091"
    ],
    "kw": "used conex box for sale",
    "vol": "1600",
    "kd": "9",
    "h1": "Used Conex Box for Sale: 20ft Once-Used Shipping Container"
  },
  {
    "description": [
      "If you are looking for a portable office building, the SELF ASSEMBLY SITE OFFICES 10ft / 3.3m x 2.3m is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $1,993 is the depot price, and delivery is quoted for your ZIP code.",
      "Full specifications are confirmed on your quote. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this portable office building",
    "metaPhrase": "a portable office building",
    "summary": "The SELF ASSEMBLY SITE OFFICES 10ft / 3.3m x 2.3m is a portable office building. From $1,993, sales only.",
    "slug": "self-assembly-site-offices-10ft-3-3m-x-2-3m",
    "categoryPath": "/shipping-container-offices/",
    "name": "SELF ASSEMBLY SITE OFFICES 10ft / 3.3m x 2.3m",
    "shortName": "SELF ASSEMBLY SITE OFFICES 10ft / 3.3m x 2.3m",
    "condition": "New, Built to Order",
    "price": 1993,
    "sizeLabel": "10ft",
    "typeLabel": "container building",
    "image": "/images/atlas-self-assembly-site-offices-10ft-3-3m-x-2-3m.webp",
    "gallery": [
      "/images/atlas-g-957-1.webp",
      "/images/atlas-g-957-2.webp",
      "/images/atlas-g-957-3.webp",
      "/images/atlas-g-957-4.webp"
    ],
    "features": [
      {
        "label": "Ready to Work In",
        "detail": "Fitted out as a workspace, with the equipment listed on the spec sheet."
      },
      {
        "label": "Insulated Steel Shell",
        "detail": "A steel container structure with insulation for year-round use."
      },
      {
        "label": "Portable",
        "detail": "Moves by flatbed and can be relocated if your plans change."
      }
    ],
    "bestFor": [
      "Job-site offices",
      "Cafes and pop-up businesses",
      "Backyard workspaces"
    ],
    "related": [
      "20ft-custom-container-office-and-tiny-home",
      "21ft-x-8ft-custom-cabin-office-canteen",
      "modified-20ft-container-office-with-glass-door-and-ac"
    ],
    "kw": "portable office building",
    "vol": "720",
    "kd": "0",
    "h1": "Portable Office Building: SELF ASSEMBLY SITE OFFICES 10ft / 3.3m x 2.3m"
  },
  {
    "description": [
      "If you are looking for a 20ft storage container, the 20ft Standard Storage Container is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $1,261 is the depot price, and delivery is quoted for your ZIP code.",
      "Full specifications are confirmed on your quote. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this 20ft storage container",
    "metaPhrase": "a 20ft storage container",
    "summary": "The 20ft Standard Storage Container is a 20ft storage container. From $1,261, sales only.",
    "slug": "20ft-standard-storage-container",
    "categoryPath": "/20ft-shipping-containers-for-sale/",
    "name": "20ft Standard Storage Container",
    "shortName": "20ft Standard Storage Container",
    "condition": "New",
    "price": 1261,
    "sizeLabel": "20ft",
    "typeLabel": "shipping container",
    "image": "/images/atlas-20ft-standard-storage-container.webp",
    "gallery": [
      "/images/photo-20ft-storage-shipping-container.webp"
    ],
    "features": [
      {
        "label": "Steel Container Build",
        "detail": "Corten steel shell with ISO corner castings, suited to storage, transport or conversion."
      },
      {
        "label": "Secure Doors",
        "detail": "Lockable door gear to protect what you store."
      },
      {
        "label": "Delivered in the Lower 48",
        "detail": "We arrange flatbed or tilt-bed delivery to your site."
      }
    ],
    "bestFor": [
      "Secure storage",
      "Job-site and farm use",
      "Conversion projects"
    ],
    "related": [
      "20ft-high-cube-custom-shipping-container-conversion",
      "20ft-custom-shipping-container-conversion",
      "20ft-used-shipping-container-1091"
    ],
    "kw": "20ft storage container",
    "vol": "880",
    "kd": "12"
  },
  {
    "description": [
      "If you are looking for a 20ft cargo container, the 20ft Standard Shipping Container is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $1,665 is the depot price, and delivery is quoted for your ZIP code.",
      "Full specifications are confirmed on your quote. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this 20ft cargo container",
    "metaPhrase": "a 20ft cargo container",
    "summary": "The 20ft Standard Shipping Container is a 20ft cargo container. From $1,665, sales only.",
    "slug": "20ft-standard-shipping-container",
    "categoryPath": "/20ft-shipping-containers-for-sale/",
    "name": "20ft Standard Shipping Container",
    "shortName": "20ft Standard Shipping Container",
    "condition": "New",
    "price": 1665,
    "sizeLabel": "20ft",
    "typeLabel": "shipping container",
    "image": "/images/atlas-20ft-standard-shipping-container.webp",
    "gallery": [
      "/images/photo-20ft-standard-shipping-container.webp",
      "/images/atlas-g-739-1.webp",
      "/images/atlas-g-739-2.webp",
      "/images/atlas-g-739-3.webp",
      "/images/atlas-g-739-4.webp"
    ],
    "features": [
      {
        "label": "Steel Container Build",
        "detail": "Corten steel shell with ISO corner castings, suited to storage, transport or conversion."
      },
      {
        "label": "Secure Doors",
        "detail": "Lockable door gear to protect what you store."
      },
      {
        "label": "Delivered in the Lower 48",
        "detail": "We arrange flatbed or tilt-bed delivery to your site."
      }
    ],
    "bestFor": [
      "Secure storage",
      "Job-site and farm use",
      "Conversion projects"
    ],
    "related": [
      "20ft-high-cube-custom-shipping-container-conversion",
      "20ft-custom-shipping-container-conversion",
      "20ft-used-shipping-container-1091"
    ],
    "kw": "20ft cargo container",
    "vol": "260",
    "kd": "0",
    "h1": "20ft Cargo Container: 20ft Standard Shipping Container"
  },
  {
    "description": [
      "If you are looking for a high cube shipping container, the 20ft High Cube Shipping Container is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $1,638 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include extra height (9ft 6in). Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this high cube shipping container",
    "metaPhrase": "a high cube shipping container",
    "summary": "The 20ft High Cube Shipping Container is a high cube shipping container, with extra height (9ft 6in). From $1,638, sales only.",
    "slug": "20ft-high-cube-shipping-container-730",
    "categoryPath": "/20ft-shipping-containers-for-sale/",
    "name": "20ft High Cube Shipping Container",
    "shortName": "20ft High Cube Shipping Container",
    "condition": "New",
    "price": 1638,
    "sizeLabel": "20ft",
    "typeLabel": "shipping container",
    "image": "/images/atlas-20ft-high-cube-shipping-container-730.webp",
    "gallery": [
      "/images/photo-20ft-high-cube-shipping-container.webp",
      "/images/atlas-g-730-1.webp",
      "/images/atlas-g-730-2.webp",
      "/images/atlas-g-730-3.webp",
      "/images/atlas-g-730-4.webp"
    ],
    "features": [
      {
        "label": "Steel Container Build",
        "detail": "Corten steel shell with ISO corner castings, suited to storage, transport or conversion."
      },
      {
        "label": "Secure Doors",
        "detail": "Lockable door gear to protect what you store."
      },
      {
        "label": "Delivered in the Lower 48",
        "detail": "We arrange flatbed or tilt-bed delivery to your site."
      }
    ],
    "bestFor": [
      "Secure storage",
      "Job-site and farm use",
      "Conversion projects"
    ],
    "related": [
      "20ft-high-cube-custom-shipping-container-conversion",
      "20ft-custom-shipping-container-conversion",
      "20ft-used-shipping-container-1091"
    ],
    "kw": "high cube shipping container",
    "vol": "1000",
    "kd": "6",
    "h1": "High Cube Shipping Container: 20ft One-Trip High Cube"
  },
  {
    "description": [
      "If you are looking for a double door shipping container, the 20ft End to End Tunnel Shipping Container is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $2,025 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include doors at both ends. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this double door shipping container",
    "metaPhrase": "a double door shipping container",
    "summary": "The 20ft End to End Tunnel Shipping Container is a double door shipping container, with doors at both ends. From $2,025, sales only.",
    "slug": "20ft-end-to-end-tunnel-shipping-container",
    "categoryPath": "/20ft-shipping-containers-for-sale/",
    "name": "20ft End to End Tunnel Shipping Container",
    "shortName": "20ft End to End Tunnel Shipping Container",
    "condition": "New",
    "price": 2025,
    "sizeLabel": "20ft",
    "typeLabel": "shipping container",
    "image": "/images/atlas-20ft-end-to-end-tunnel-shipping-container.webp",
    "gallery": [
      "/images/atlas-g-722-1.webp",
      "/images/atlas-g-722-2.webp",
      "/images/atlas-g-722-3.webp",
      "/images/atlas-g-722-4.webp"
    ],
    "features": [
      {
        "label": "Steel Container Build",
        "detail": "Corten steel shell with ISO corner castings, suited to storage, transport or conversion."
      },
      {
        "label": "Secure Doors",
        "detail": "Lockable door gear to protect what you store."
      },
      {
        "label": "Delivered in the Lower 48",
        "detail": "We arrange flatbed or tilt-bed delivery to your site."
      }
    ],
    "bestFor": [
      "Secure storage",
      "Job-site and farm use",
      "Conversion projects"
    ],
    "related": [
      "20ft-high-cube-custom-shipping-container-conversion",
      "20ft-custom-shipping-container-conversion",
      "20ft-used-shipping-container-1091"
    ],
    "kw": "double door shipping container",
    "vol": "210",
    "kd": "0",
    "h1": "Double Door Shipping Container: 20ft End to End Tunnel Shipping Container"
  },
  {
    "description": [
      "If you are looking for a shipping container with garage door, the 20ft Shipping Container With Roll Up Side Doors is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $1,530 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include roll-up doors, side access doors. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this shipping container with garage door",
    "metaPhrase": "a shipping container with garage door",
    "summary": "The 20ft Shipping Container With Roll Up Side Doors is a shipping container with garage door, with roll-up doors, side access doors. From $1,530, sales only.",
    "slug": "20ft-shipping-container-with-roll-up-side-doors",
    "categoryPath": "/20ft-shipping-containers-for-sale/",
    "name": "20ft Shipping Container With Roll Up Side Doors",
    "shortName": "20ft Shipping Container With Roll Up",
    "condition": "New",
    "price": 1530,
    "sizeLabel": "20ft",
    "typeLabel": "shipping container",
    "image": "/images/atlas-20ft-shipping-container-with-roll-up-side-doors.webp",
    "gallery": [],
    "features": [
      {
        "label": "Steel Container Build",
        "detail": "Corten steel shell with ISO corner castings, suited to storage, transport or conversion."
      },
      {
        "label": "Secure Doors",
        "detail": "Lockable door gear to protect what you store."
      },
      {
        "label": "Delivered in the Lower 48",
        "detail": "We arrange flatbed or tilt-bed delivery to your site."
      }
    ],
    "bestFor": [
      "Secure storage",
      "Job-site and farm use",
      "Conversion projects"
    ],
    "related": [
      "20ft-high-cube-custom-shipping-container-conversion",
      "20ft-custom-shipping-container-conversion",
      "20ft-used-shipping-container-1091"
    ],
    "kw": "shipping container with garage door",
    "vol": "110",
    "kd": "0",
    "h1": "Shipping Container with Garage Door: 20ft Shipping Container With Roll Up Side Doors"
  },
  {
    "description": [
      "If you are looking for a one-trip shipping container, the 20ft One-Trip High Cube Shipping Container is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $3,150 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include extra height (9ft 6in), one-trip condition, lockbox protection, CSC plate. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this one-trip shipping container",
    "metaPhrase": "a one-trip shipping container",
    "summary": "The 20ft One-Trip High Cube Shipping Container is a one-trip shipping container, with extra height (9ft 6in), one-trip condition, lockbox protection. From $3,150, sales only.",
    "slug": "20ft-one-trip-high-cube-shipping-container",
    "categoryPath": "/20ft-shipping-containers-for-sale/",
    "name": "20ft One-Trip High Cube Shipping Container",
    "shortName": "20ft One-Trip High Cube Shipping Container",
    "condition": "New / One-Trip",
    "price": 3150,
    "sizeLabel": "20ft",
    "typeLabel": "shipping container",
    "image": "/images/atlas-20ft-one-trip-high-cube-shipping-container.webp",
    "gallery": [
      "/images/photo-20ft-high-cube-shipping-container.webp",
      "/images/atlas-g-516-1.webp",
      "/images/atlas-g-516-2.webp",
      "/images/atlas-g-516-3.webp"
    ],
    "features": [
      {
        "label": "Steel Container Build",
        "detail": "Corten steel shell with ISO corner castings, suited to storage, transport or conversion."
      },
      {
        "label": "Secure Doors",
        "detail": "Lockable door gear to protect what you store."
      },
      {
        "label": "Delivered in the Lower 48",
        "detail": "We arrange flatbed or tilt-bed delivery to your site."
      }
    ],
    "bestFor": [
      "Secure storage",
      "Job-site and farm use",
      "Conversion projects"
    ],
    "related": [
      "20ft-high-cube-custom-shipping-container-conversion",
      "20ft-custom-shipping-container-conversion",
      "20ft-used-shipping-container-1091"
    ],
    "kw": "one trip shipping container",
    "vol": "480",
    "kd": "0"
  },
  {
    "description": [
      "If you are looking for a 20ft reefer container, the 20ft Refrigerated Container is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $5,000 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include a refrigeration unit. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this 20ft reefer container",
    "metaPhrase": "a 20ft reefer container",
    "summary": "The 20ft Refrigerated Container is a 20ft reefer container, with a refrigeration unit. From $5,000, sales only.",
    "slug": "20ft-refrigerated-container",
    "categoryPath": "/shipping-containers-for-sale/",
    "name": "20ft Refrigerated Container",
    "shortName": "20ft Refrigerated Container",
    "condition": "Used",
    "price": 5000,
    "sizeLabel": "20ft",
    "typeLabel": "refrigerated container",
    "image": "/images/atlas-20ft-refrigerated-container.webp",
    "gallery": [
      "/images/atlas-g-500-1.webp",
      "/images/atlas-g-500-2.webp",
      "/images/atlas-g-500-3.webp",
      "/images/atlas-g-500-4.webp"
    ],
    "features": [
      {
        "label": "Temperature-Controlled",
        "detail": "Built-in refrigeration unit for chilled or frozen storage."
      },
      {
        "label": "Insulated Walls",
        "detail": "Insulated steel box holds the set temperature."
      },
      {
        "label": "Power Required",
        "detail": "Needs a suitable electrical supply on site. Confirm the requirement when you quote."
      }
    ],
    "bestFor": [
      "Food storage",
      "Events and catering",
      "Temperature-controlled stock"
    ],
    "related": [
      "40ft-refrigerated-shipping-container",
      "10ft-refrigerated-shipping-container",
      "20ft-refrigerated-container-unit-b",
      "20ft-refrigerated-container-unit-a"
    ],
    "kw": "20ft reefer container",
    "vol": "260",
    "kd": "0",
    "h1": "20ft Reefer Container: 20ft Refrigerated Container"
  },
  {
    "description": [
      "If you are looking for a prefab office building, the 20ft Prefab Container Office is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $6,500 is the depot price, and delivery is quoted for your ZIP code.",
      "Full specifications are confirmed on your quote. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this prefab office building",
    "metaPhrase": "a prefab office building",
    "summary": "The 20ft Prefab Container Office is a prefab office building. From $6,500, sales only.",
    "slug": "20ft-prefab-container-office",
    "categoryPath": "/shipping-container-offices/",
    "name": "20ft Prefab Container Office",
    "shortName": "20ft Prefab Container Office",
    "condition": "New, Built to Order",
    "price": 6500,
    "sizeLabel": "20ft",
    "typeLabel": "container building",
    "image": "/images/atlas-20ft-prefab-container-office.webp",
    "gallery": [
      "/images/atlas-g-495-1.webp",
      "/images/atlas-g-495-2.webp",
      "/images/atlas-g-495-3.webp"
    ],
    "features": [
      {
        "label": "Ready to Work In",
        "detail": "Fitted out as a workspace, with the equipment listed on the spec sheet."
      },
      {
        "label": "Insulated Steel Shell",
        "detail": "A steel container structure with insulation for year-round use."
      },
      {
        "label": "Portable",
        "detail": "Moves by flatbed and can be relocated if your plans change."
      }
    ],
    "bestFor": [
      "Job-site offices",
      "Cafes and pop-up businesses",
      "Backyard workspaces"
    ],
    "related": [
      "20ft-custom-container-office-and-tiny-home",
      "21ft-x-8ft-custom-cabin-office-canteen",
      "modified-20ft-container-office-with-glass-door-and-ac"
    ],
    "kw": "prefab office building",
    "vol": "480",
    "kd": "19",
    "h1": "Prefab Office Building: 20ft Prefab Container Office"
  },
  {
    "description": [
      "If you are looking for a new 20ft shipping container, the 20ft One-Trip Shipping Container is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $3,850 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include side access doors, extra height (9ft 6in), one-trip condition, lockbox protection. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this new 20ft shipping container",
    "metaPhrase": "a new 20ft shipping container",
    "summary": "The 20ft One-Trip Shipping Container is a new 20ft shipping container, with side access doors, extra height (9ft 6in), one-trip condition. From $3,850, sales only.",
    "slug": "20ft-one-trip-shipping-container-489",
    "categoryPath": "/20ft-shipping-containers-for-sale/",
    "name": "20ft One-Trip Shipping Container",
    "shortName": "20ft One-Trip Shipping Container",
    "condition": "New / One-Trip",
    "price": 3850,
    "sizeLabel": "20ft",
    "typeLabel": "shipping container",
    "image": "/images/atlas-20ft-one-trip-shipping-container-489.webp",
    "gallery": [
      "/images/atlas-g-489-1.webp",
      "/images/atlas-g-489-2.webp",
      "/images/atlas-g-489-3.webp",
      "/images/atlas-g-489-4.webp"
    ],
    "features": [
      {
        "label": "Steel Container Build",
        "detail": "Corten steel shell with ISO corner castings, suited to storage, transport or conversion."
      },
      {
        "label": "Secure Doors",
        "detail": "Lockable door gear to protect what you store."
      },
      {
        "label": "Delivered in the Lower 48",
        "detail": "We arrange flatbed or tilt-bed delivery to your site."
      }
    ],
    "bestFor": [
      "Secure storage",
      "Job-site and farm use",
      "Conversion projects"
    ],
    "related": [
      "20ft-high-cube-custom-shipping-container-conversion",
      "20ft-custom-shipping-container-conversion",
      "20ft-used-shipping-container-1091"
    ],
    "kw": "new 20ft shipping container",
    "vol": "390",
    "kd": "0",
    "h1": "New 20ft Shipping Container: 20ft One-Trip Shipping Container"
  },
  {
    "description": [
      "If you are looking for a 20 ft side opening shipping container, the 20ft High Cube Full Side Access Container is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $4,050 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include side access doors, extra height (9ft 6in), one-trip condition, lockbox protection, CSC plate. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this 20 ft side opening shipping container",
    "metaPhrase": "a 20 ft side opening shipping container",
    "summary": "The 20ft High Cube Full Side Access Container is a 20 ft side opening shipping container, with side access doors, extra height (9ft 6in), one-trip condition. From $4,050, sales only.",
    "slug": "20ft-high-cube-full-side-access-container",
    "categoryPath": "/20ft-shipping-containers-for-sale/",
    "name": "20ft High Cube Full Side Access Container",
    "shortName": "20ft High Cube Full Side Access Container",
    "condition": "New / One-Trip",
    "price": 4050,
    "sizeLabel": "20ft",
    "typeLabel": "shipping container",
    "image": "/images/atlas-20ft-high-cube-full-side-access-container.webp",
    "gallery": [
      "/images/atlas-g-483-1.webp",
      "/images/atlas-g-483-2.webp",
      "/images/atlas-g-483-3.webp",
      "/images/atlas-g-483-4.webp"
    ],
    "features": [
      {
        "label": "Steel Container Build",
        "detail": "Corten steel shell with ISO corner castings, suited to storage, transport or conversion."
      },
      {
        "label": "Secure Doors",
        "detail": "Lockable door gear to protect what you store."
      },
      {
        "label": "Delivered in the Lower 48",
        "detail": "We arrange flatbed or tilt-bed delivery to your site."
      }
    ],
    "bestFor": [
      "Secure storage",
      "Job-site and farm use",
      "Conversion projects"
    ],
    "related": [
      "20ft-high-cube-custom-shipping-container-conversion",
      "20ft-custom-shipping-container-conversion",
      "20ft-used-shipping-container-1091"
    ],
    "kw": "20 ft side opening shipping container",
    "vol": "210",
    "kd": "0",
    "h1": "20 ft Side Opening Shipping Container: 20ft High Cube Full Side Access Container"
  },
  {
    "description": [
      "If you are looking for a used 40ft container, the Used 40ft Shipping Container is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $1,935 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include roll-up doors, lockbox protection. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this used 40ft container",
    "metaPhrase": "a used 40ft container",
    "summary": "The Used 40ft Shipping Container is a used 40ft container, with roll-up doors, lockbox protection. From $1,935, sales only.",
    "slug": "used-40ft-shipping-container",
    "categoryPath": "/40ft-shipping-containers-for-sale/",
    "name": "Used 40ft Shipping Container",
    "shortName": "Used 40ft Shipping Container",
    "condition": "Used",
    "price": 1935,
    "sizeLabel": "40ft",
    "typeLabel": "shipping container",
    "image": "/images/atlas-used-40ft-shipping-container.webp",
    "gallery": [
      "/images/atlas-g-1036-1.webp",
      "/images/atlas-g-1036-2.webp",
      "/images/atlas-g-1036-3.webp",
      "/images/atlas-g-1036-4.webp"
    ],
    "features": [
      {
        "label": "Steel Container Build",
        "detail": "Corten steel shell with ISO corner castings, suited to storage, transport or conversion."
      },
      {
        "label": "Secure Doors",
        "detail": "Lockable door gear to protect what you store."
      },
      {
        "label": "Delivered in the Lower 48",
        "detail": "We arrange flatbed or tilt-bed delivery to your site."
      }
    ],
    "bestFor": [
      "Secure storage",
      "Job-site and farm use",
      "Conversion projects"
    ],
    "related": [
      "converted-40ft-shipping-container",
      "40ft-new-shipping-container",
      "40ft-storage-container-with-roll-up-side-doors"
    ],
    "kw": "used 40ft container",
    "vol": "210",
    "kd": "7"
  },
  {
    "description": [
      "Checking the 40ft container price? The 40ft New Shipping Container starts at $2,795 at the depot, and we sell it outright with delivery across the lower 48 states. Delivery is quoted for your ZIP code.",
      "Listed features include side access doors, lockbox protection. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "40ft container price and specs",
    "metaPhrase": "the best 40ft container price",
    "summary": "The 40ft New Shipping Container starts at $2,795, a competitive 40ft container price, with side access doors, lockbox protection. Sales only.",
    "slug": "40ft-new-shipping-container",
    "categoryPath": "/40ft-shipping-containers-for-sale/",
    "name": "40ft New Shipping Container",
    "shortName": "40ft New Shipping Container",
    "condition": "New / One-Trip",
    "price": 2795,
    "sizeLabel": "40ft",
    "typeLabel": "shipping container",
    "image": "/images/atlas-40ft-new-shipping-container.webp",
    "gallery": [],
    "features": [
      {
        "label": "Steel Container Build",
        "detail": "Corten steel shell with ISO corner castings, suited to storage, transport or conversion."
      },
      {
        "label": "Secure Doors",
        "detail": "Lockable door gear to protect what you store."
      },
      {
        "label": "Delivered in the Lower 48",
        "detail": "We arrange flatbed or tilt-bed delivery to your site."
      }
    ],
    "bestFor": [
      "Secure storage",
      "Job-site and farm use",
      "Conversion projects"
    ],
    "related": [
      "converted-40ft-shipping-container",
      "used-40ft-shipping-container",
      "40ft-storage-container-with-roll-up-side-doors"
    ],
    "kw": "40ft container price",
    "vol": "390",
    "kd": "0",
    "h1": "40ft Container Price: 40ft New Shipping Container"
  },
  {
    "description": [
      "If you are looking for a 40 ft conex box, the 40ft High Cube One Trip Shipping Container is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $2,700 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include extra height (9ft 6in), one-trip condition. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this 40 ft conex box for sale",
    "metaPhrase": "a 40 ft conex box for sale",
    "summary": "The 40ft High Cube One Trip Shipping Container is a 40 ft conex box for sale, with extra height (9ft 6in), one-trip condition. From $2,700, sales only.",
    "slug": "40ft-high-cube-one-trip-shipping-container-953",
    "categoryPath": "/40ft-high-cube-shipping-containers-for-sale/",
    "name": "40ft High Cube One Trip Shipping Container",
    "shortName": "40ft High Cube One Trip Shipping Container",
    "condition": "New / One-Trip",
    "price": 2700,
    "sizeLabel": "40ft",
    "typeLabel": "shipping container",
    "image": "/images/atlas-40ft-high-cube-one-trip-shipping-container-953.webp",
    "gallery": [
      "/images/photo-40ft-high-cube-shipping-container.webp"
    ],
    "features": [
      {
        "label": "Steel Container Build",
        "detail": "Corten steel shell with ISO corner castings, suited to storage, transport or conversion."
      },
      {
        "label": "Secure Doors",
        "detail": "Lockable door gear to protect what you store."
      },
      {
        "label": "Delivered in the Lower 48",
        "detail": "We arrange flatbed or tilt-bed delivery to your site."
      }
    ],
    "bestFor": [
      "Secure storage",
      "Job-site and farm use",
      "Conversion projects"
    ],
    "related": [
      "40ft-one-trip-high-cube-shipping-container",
      "40ft-high-cube-shipping-container"
    ],
    "kw": "40 ft conex box for sale",
    "vol": "210",
    "kd": "0",
    "h1": "40 ft Conex Box for Sale: 40ft High Cube One Trip Shipping Container"
  },
  {
    "description": [
      "If you are looking for a 40ft storage container, the 40ft Storage Container With Roll Up Side Doors is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $4,950 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include roll-up doors, side access doors. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this 40ft storage container",
    "metaPhrase": "a 40ft storage container",
    "summary": "The 40ft Storage Container With Roll Up Side Doors is a 40ft storage container, with roll-up doors, side access doors. From $4,950, sales only.",
    "slug": "40ft-storage-container-with-roll-up-side-doors",
    "categoryPath": "/40ft-shipping-containers-for-sale/",
    "name": "40ft Storage Container With Roll Up Side Doors",
    "shortName": "40ft Storage Container With Roll Up Side Doors",
    "condition": "New",
    "price": 4950,
    "sizeLabel": "40ft",
    "typeLabel": "shipping container",
    "image": "/images/atlas-40ft-storage-container-with-roll-up-side-doors.webp",
    "gallery": [
      "/images/atlas-g-771-2.webp"
    ],
    "features": [
      {
        "label": "Steel Container Build",
        "detail": "Corten steel shell with ISO corner castings, suited to storage, transport or conversion."
      },
      {
        "label": "Secure Doors",
        "detail": "Lockable door gear to protect what you store."
      },
      {
        "label": "Delivered in the Lower 48",
        "detail": "We arrange flatbed or tilt-bed delivery to your site."
      }
    ],
    "bestFor": [
      "Secure storage",
      "Job-site and farm use",
      "Conversion projects"
    ],
    "related": [
      "converted-40ft-shipping-container",
      "used-40ft-shipping-container",
      "40ft-new-shipping-container"
    ],
    "kw": "40ft storage container",
    "vol": "480",
    "kd": "8"
  },
  {
    "description": [
      "If you are looking for an open side shipping container, the 40ft Open Side Doors Shipping Container is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $4,050 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include side access doors. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this open side shipping container",
    "metaPhrase": "an open side shipping container",
    "summary": "The 40ft Open Side Doors Shipping Container is an open side shipping container, with side access doors. From $4,050, sales only.",
    "slug": "40ft-open-side-doors-shipping-container",
    "categoryPath": "/40ft-shipping-containers-for-sale/",
    "name": "40ft Open Side Doors Shipping Container",
    "shortName": "40ft Open Side Doors Shipping Container",
    "condition": "New",
    "price": 4050,
    "sizeLabel": "40ft",
    "typeLabel": "shipping container",
    "image": "/images/atlas-40ft-open-side-doors-shipping-container.webp",
    "gallery": [
      "/images/atlas-g-762-1.webp",
      "/images/atlas-g-762-2.webp",
      "/images/atlas-g-762-3.webp",
      "/images/atlas-g-762-4.webp"
    ],
    "features": [
      {
        "label": "Steel Container Build",
        "detail": "Corten steel shell with ISO corner castings, suited to storage, transport or conversion."
      },
      {
        "label": "Secure Doors",
        "detail": "Lockable door gear to protect what you store."
      },
      {
        "label": "Delivered in the Lower 48",
        "detail": "We arrange flatbed or tilt-bed delivery to your site."
      }
    ],
    "bestFor": [
      "Secure storage",
      "Job-site and farm use",
      "Conversion projects"
    ],
    "related": [
      "converted-40ft-shipping-container",
      "used-40ft-shipping-container",
      "40ft-new-shipping-container"
    ],
    "kw": "open side shipping container",
    "vol": "590",
    "kd": "0"
  },
  {
    "description": [
      "If you are looking for a reefer container, the 40ft Refrigerated Shipping Container is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $6,030 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include a refrigeration unit. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this reefer container for sale",
    "metaPhrase": "a reefer container for sale",
    "summary": "The 40ft Refrigerated Shipping Container is a reefer container for sale, with a refrigeration unit. From $6,030, sales only.",
    "slug": "40ft-refrigerated-shipping-container",
    "categoryPath": "/shipping-containers-for-sale/",
    "name": "40ft Refrigerated Shipping Container",
    "shortName": "40ft Refrigerated Shipping Container",
    "condition": "New",
    "price": 6030,
    "sizeLabel": "40ft",
    "typeLabel": "refrigerated container",
    "image": "/images/atlas-40ft-refrigerated-shipping-container.webp",
    "gallery": [
      "/images/atlas-g-748-1.webp",
      "/images/atlas-g-748-2.webp",
      "/images/atlas-g-748-3.webp",
      "/images/atlas-g-748-4.webp"
    ],
    "features": [
      {
        "label": "Temperature-Controlled",
        "detail": "Built-in refrigeration unit for chilled or frozen storage."
      },
      {
        "label": "Insulated Walls",
        "detail": "Insulated steel box holds the set temperature."
      },
      {
        "label": "Power Required",
        "detail": "Needs a suitable electrical supply on site. Confirm the requirement when you quote."
      }
    ],
    "bestFor": [
      "Food storage",
      "Events and catering",
      "Temperature-controlled stock"
    ],
    "related": [
      "20ft-refrigerated-container",
      "10ft-refrigerated-shipping-container",
      "20ft-refrigerated-container-unit-b",
      "20ft-refrigerated-container-unit-a"
    ],
    "kw": "reefer container for sale",
    "vol": "260",
    "kd": "0",
    "h1": "Reefer Container for Sale: 40ft Refrigerated Shipping Container"
  },
  {
    "description": [
      "If you are looking for an intermodal shipping container, the 40ft One-Trip High Cube Shipping Container is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $4,950 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include extra height (9ft 6in), one-trip condition, lockbox protection, CSC plate. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this intermodal shipping container",
    "metaPhrase": "an intermodal shipping container",
    "summary": "The 40ft One-Trip High Cube Shipping Container is an intermodal shipping container, with extra height (9ft 6in), one-trip condition, lockbox protection. From $4,950, sales only.",
    "slug": "40ft-one-trip-high-cube-shipping-container",
    "categoryPath": "/40ft-high-cube-shipping-containers-for-sale/",
    "name": "40ft One-Trip High Cube Shipping Container",
    "shortName": "40ft One-Trip High Cube Shipping Container",
    "condition": "New / One-Trip",
    "price": 4950,
    "sizeLabel": "40ft",
    "typeLabel": "shipping container",
    "image": "/images/atlas-40ft-one-trip-high-cube-shipping-container.webp",
    "gallery": [
      "/images/photo-40ft-high-cube-shipping-container.webp",
      "/images/atlas-g-323-1.webp",
      "/images/atlas-g-323-2.webp",
      "/images/atlas-g-323-3.webp",
      "/images/atlas-g-323-4.webp"
    ],
    "features": [
      {
        "label": "Steel Container Build",
        "detail": "Corten steel shell with ISO corner castings, suited to storage, transport or conversion."
      },
      {
        "label": "Secure Doors",
        "detail": "Lockable door gear to protect what you store."
      },
      {
        "label": "Delivered in the Lower 48",
        "detail": "We arrange flatbed or tilt-bed delivery to your site."
      }
    ],
    "bestFor": [
      "Secure storage",
      "Job-site and farm use",
      "Conversion projects"
    ],
    "related": [
      "40ft-high-cube-one-trip-shipping-container-953",
      "40ft-high-cube-shipping-container"
    ],
    "kw": "intermodal shipping container",
    "vol": "1300",
    "kd": "14",
    "h1": "Intermodal Shipping Container: 40ft One-Trip High Cube Shipping Container"
  },
  {
    "description": [
      "If you are looking for a 40ft high cube container, the 40ft High Cube Shipping Container is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $6,595 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include side access doors, doors at both ends, extra height (9ft 6in), one-trip condition. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this 40ft high cube container",
    "metaPhrase": "a 40ft high cube container",
    "summary": "The 40ft High Cube Shipping Container is a 40ft high cube container, with side access doors, doors at both ends, extra height (9ft 6in). From $6,595, sales only.",
    "slug": "40ft-high-cube-shipping-container",
    "categoryPath": "/40ft-high-cube-shipping-containers-for-sale/",
    "name": "40ft High Cube Shipping Container",
    "shortName": "40ft High Cube Shipping Container",
    "condition": "New / One-Trip",
    "price": 6595,
    "sizeLabel": "40ft",
    "typeLabel": "shipping container",
    "image": "/images/atlas-40ft-high-cube-shipping-container.webp",
    "gallery": [
      "/images/atlas-g-318-1.webp",
      "/images/atlas-g-318-2.webp",
      "/images/atlas-g-318-3.webp"
    ],
    "features": [
      {
        "label": "Steel Container Build",
        "detail": "Corten steel shell with ISO corner castings, suited to storage, transport or conversion."
      },
      {
        "label": "Secure Doors",
        "detail": "Lockable door gear to protect what you store."
      },
      {
        "label": "Delivered in the Lower 48",
        "detail": "We arrange flatbed or tilt-bed delivery to your site."
      }
    ],
    "bestFor": [
      "Secure storage",
      "Job-site and farm use",
      "Conversion projects"
    ],
    "related": [
      "40ft-high-cube-one-trip-shipping-container-953",
      "40ft-one-trip-high-cube-shipping-container"
    ],
    "kw": "40ft high cube container",
    "vol": "590",
    "kd": "14"
  },
  {
    "description": [
      "If you are looking for a 20ft conex box, the 20ft High Cube Double Door New (One Trip) Shipping Container is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $1,564 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include doors at both ends, extra height (9ft 6in), one-trip condition. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this 20ft conex box",
    "metaPhrase": "a 20ft conex box",
    "summary": "The 20ft High Cube Double Door New (One Trip) Shipping Container is a 20ft conex box, with doors at both ends, extra height (9ft 6in), one-trip condition. From $1,564, sales only.",
    "slug": "20ft-high-cube-double-door-new-one-trip-shipping-container",
    "categoryPath": "/20ft-shipping-containers-for-sale/",
    "name": "20ft High Cube Double Door New (One Trip) Shipping Container",
    "shortName": "20ft High Cube Double Door New (One Trip)",
    "condition": "New / One-Trip",
    "price": 1564,
    "sizeLabel": "20ft",
    "typeLabel": "shipping container",
    "image": "/images/atlas-20ft-high-cube-double-door-new-one-trip-shipping-container.webp",
    "gallery": [],
    "features": [
      {
        "label": "Steel Container Build",
        "detail": "Corten steel shell with ISO corner castings, suited to storage, transport or conversion."
      },
      {
        "label": "Secure Doors",
        "detail": "Lockable door gear to protect what you store."
      },
      {
        "label": "Delivered in the Lower 48",
        "detail": "We arrange flatbed or tilt-bed delivery to your site."
      }
    ],
    "bestFor": [
      "Secure storage",
      "Job-site and farm use",
      "Conversion projects"
    ],
    "related": [
      "20ft-high-cube-custom-shipping-container-conversion",
      "20ft-custom-shipping-container-conversion",
      "20ft-used-shipping-container-1091"
    ],
    "kw": "20ft conex box",
    "vol": "880",
    "kd": "2",
    "h1": "20ft Conex Box: 20ft High Cube Double Door New (One Trip) Shipping Container"
  },
  {
    "description": [
      "If you are looking for an insulated shipping container, the 10ft Accommodation Container is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $4,200 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include insulated walls, heating, large windows, lockbox protection, CSC plate. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this insulated shipping container",
    "metaPhrase": "an insulated shipping container",
    "summary": "The 10ft Accommodation Container is an insulated shipping container, with insulated walls, heating, large windows. From $4,200, sales only.",
    "slug": "10ft-accommodation-container",
    "categoryPath": "/shipping-container-homes-for-sale/",
    "name": "10ft Accommodation Container",
    "shortName": "10ft Accommodation Container",
    "condition": "New, Built to Order",
    "price": 4200,
    "sizeLabel": "10ft",
    "typeLabel": "container home",
    "image": "/images/atlas-10ft-accommodation-container.webp",
    "gallery": [
      "/images/atlas-g-561-1.webp",
      "/images/atlas-g-561-2.webp",
      "/images/atlas-g-561-3.webp",
      "/images/atlas-g-561-4.webp"
    ],
    "features": [
      {
        "label": "Prefab Container Build",
        "detail": "Built off site, so installation on your property is quicker than a standard build."
      },
      {
        "label": "Insulated Living Space",
        "detail": "Fitted with insulation and interior finishes as described in the specification."
      },
      {
        "label": "Permits Apply",
        "detail": "Local zoning and building codes decide where it can be placed. Check with your planning office."
      }
    ],
    "bestFor": [
      "Tiny and guest homes",
      "Short-term rentals",
      "Accessory dwellings (check permits)"
    ],
    "related": [
      "luxury-3-bedroom-prefabricated-modular-container-home-villa",
      "luxury-1bhk-duplex-container-home-with-spacious-outdoor-deck",
      "4-bedroom-2-story-luxury-modular-container-home-villa"
    ],
    "kw": "insulated shipping container",
    "vol": "2400",
    "kd": "0",
    "h1": "Insulated Shipping Container: 10ft Accommodation Container"
  },
  {
    "description": [
      "If you are looking for a container bar, the 10ft Bar Container is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $4,300 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include lockbox protection. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this container bar",
    "metaPhrase": "a container bar",
    "summary": "The 10ft Bar Container is a container bar, with lockbox protection. From $4,300, sales only.",
    "slug": "10ft-bar-container",
    "categoryPath": "/shipping-container-offices/",
    "name": "10ft Bar Container",
    "shortName": "10ft Bar Container",
    "condition": "New, Built to Order",
    "price": 4300,
    "sizeLabel": "10ft",
    "typeLabel": "container building",
    "image": "/images/atlas-10ft-bar-container.webp",
    "gallery": [
      "/images/atlas-g-556-1.webp",
      "/images/atlas-g-556-2.webp",
      "/images/atlas-g-556-3.webp"
    ],
    "features": [
      {
        "label": "Ready to Work In",
        "detail": "Fitted out as a workspace, with the equipment listed on the spec sheet."
      },
      {
        "label": "Insulated Steel Shell",
        "detail": "A steel container structure with insulation for year-round use."
      },
      {
        "label": "Portable",
        "detail": "Moves by flatbed and can be relocated if your plans change."
      }
    ],
    "bestFor": [
      "Job-site offices",
      "Cafes and pop-up businesses",
      "Backyard workspaces"
    ],
    "related": [
      "20ft-custom-container-office-and-tiny-home",
      "21ft-x-8ft-custom-cabin-office-canteen",
      "modified-20ft-container-office-with-glass-door-and-ac"
    ],
    "kw": "container bar",
    "vol": "4400",
    "kd": "14"
  },
  {
    "description": [
      "If you are looking for an ISO shipping container, the 10ft One-Trip High Cube Shipping Container is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $2,500 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include extra height (9ft 6in), one-trip condition, lockbox protection, CSC plate. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this ISO shipping container",
    "metaPhrase": "an ISO shipping container",
    "summary": "The 10ft One-Trip High Cube Shipping Container is an ISO shipping container, with extra height (9ft 6in), one-trip condition, lockbox protection. From $2,500, sales only.",
    "slug": "10ft-one-trip-high-cube-shipping-container",
    "categoryPath": "/10ft-shipping-containers-for-sale/",
    "name": "10ft One-Trip High Cube Shipping Container",
    "shortName": "10ft One-Trip High Cube Shipping Container",
    "condition": "New / One-Trip",
    "price": 2500,
    "sizeLabel": "10ft",
    "typeLabel": "shipping container",
    "image": "/images/atlas-10ft-one-trip-high-cube-shipping-container.webp",
    "gallery": [
      "/images/photo-10ft-high-cube-shipping-container.webp",
      "/images/atlas-g-545-1.webp",
      "/images/atlas-g-545-2.webp",
      "/images/atlas-g-545-3.webp"
    ],
    "features": [
      {
        "label": "Steel Container Build",
        "detail": "Corten steel shell with ISO corner castings, suited to storage, transport or conversion."
      },
      {
        "label": "Secure Doors",
        "detail": "Lockable door gear to protect what you store."
      },
      {
        "label": "Delivered in the Lower 48",
        "detail": "We arrange flatbed or tilt-bed delivery to your site."
      }
    ],
    "bestFor": [
      "Secure storage",
      "Job-site and farm use",
      "Conversion projects"
    ],
    "related": [
      "10ft-used-shipping-container-1132",
      "new-10ft-shipping-container",
      "10-hc-used-container-with-rollup-door"
    ],
    "kw": "iso shipping container",
    "vol": "390",
    "kd": "18",
    "h1": "ISO Shipping Container: 10ft One-Trip High Cube Shipping Container"
  },
  {
    "description": [
      "If you are looking for a cold storage container, the 10ft Refrigerated Shipping Container is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $3,500 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include CSC plate, a refrigeration unit. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this cold storage container",
    "metaPhrase": "a cold storage container",
    "summary": "The 10ft Refrigerated Shipping Container is a cold storage container, with CSC plate, a refrigeration unit. From $3,500, sales only.",
    "slug": "10ft-refrigerated-shipping-container",
    "categoryPath": "/shipping-containers-for-sale/",
    "name": "10ft Refrigerated Shipping Container",
    "shortName": "10ft Refrigerated Shipping Container",
    "condition": "Used",
    "price": 3500,
    "sizeLabel": "10ft",
    "typeLabel": "refrigerated container",
    "image": "/images/atlas-10ft-refrigerated-shipping-container.webp",
    "gallery": [
      "/images/atlas-g-539-1.webp",
      "/images/atlas-g-539-2.webp",
      "/images/atlas-g-539-3.webp",
      "/images/atlas-g-539-4.webp"
    ],
    "features": [
      {
        "label": "Temperature-Controlled",
        "detail": "Built-in refrigeration unit for chilled or frozen storage."
      },
      {
        "label": "Insulated Walls",
        "detail": "Insulated steel box holds the set temperature."
      },
      {
        "label": "Power Required",
        "detail": "Needs a suitable electrical supply on site. Confirm the requirement when you quote."
      }
    ],
    "bestFor": [
      "Food storage",
      "Events and catering",
      "Temperature-controlled stock"
    ],
    "related": [
      "20ft-refrigerated-container",
      "40ft-refrigerated-shipping-container",
      "20ft-refrigerated-container-unit-b",
      "20ft-refrigerated-container-unit-a"
    ],
    "kw": "cold storage container",
    "vol": "260",
    "kd": "14",
    "h1": "Cold Storage Container: 10ft Refrigerated Shipping Container"
  },
  {
    "description": [
      "If you are looking for a 10 ft conex box, the 10ft Shipping Container with End Roll-Up Door is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $1,350 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include roll-up doors. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this 10 ft conex box",
    "metaPhrase": "a 10 ft conex box",
    "summary": "The 10ft Shipping Container with End Roll-Up Door is a 10 ft conex box, with roll-up doors. From $1,350, sales only.",
    "slug": "10ft-shipping-container-with-end-roll-up-door",
    "categoryPath": "/10ft-shipping-containers-for-sale/",
    "name": "10ft Shipping Container with End Roll-Up Door",
    "shortName": "10ft Shipping Container with End Roll-Up Door",
    "condition": "New / One-Trip",
    "price": 1350,
    "sizeLabel": "10ft",
    "typeLabel": "shipping container",
    "image": "/images/atlas-10ft-shipping-container-with-end-roll-up-door.webp",
    "gallery": [
      "/images/atlas-g-535-1.webp",
      "/images/atlas-g-535-2.webp"
    ],
    "features": [
      {
        "label": "Steel Container Build",
        "detail": "Corten steel shell with ISO corner castings, suited to storage, transport or conversion."
      },
      {
        "label": "Secure Doors",
        "detail": "Lockable door gear to protect what you store."
      },
      {
        "label": "Delivered in the Lower 48",
        "detail": "We arrange flatbed or tilt-bed delivery to your site."
      }
    ],
    "bestFor": [
      "Secure storage",
      "Job-site and farm use",
      "Conversion projects"
    ],
    "related": [
      "10ft-used-shipping-container-1132",
      "new-10ft-shipping-container",
      "10-hc-used-container-with-rollup-door"
    ],
    "kw": "10 ft conex box",
    "vol": "320",
    "kd": "0",
    "h1": "10 ft Conex Box: 10ft Shipping Container with End Roll-Up Door"
  },
  {
    "description": [
      "If you are looking for a guard shack, the Gray Guard Shack With AC is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $3,510 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include insulated walls, air conditioning, heating, large windows. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this guard shack for sale",
    "metaPhrase": "a guard shack for sale",
    "summary": "The Gray Guard Shack With AC is a guard shack for sale, with insulated walls, air conditioning, heating. From $3,510, sales only.",
    "slug": "gray-guard-shack-with-ac",
    "categoryPath": "/modified-shipping-containers/",
    "name": "Gray Guard Shack With AC",
    "shortName": "Gray Guard Shack With AC",
    "condition": "New, Built to Order",
    "price": 3510,
    "sizeLabel": "guard booth",
    "typeLabel": "guard booth",
    "image": "/images/atlas-gray-guard-shack-with-ac.webp",
    "gallery": [
      "/images/atlas-g-695-1.webp",
      "/images/atlas-g-695-2.webp",
      "/images/atlas-g-695-3.webp",
      "/images/atlas-g-695-4.webp"
    ],
    "features": [
      {
        "label": "Insulated Booth",
        "detail": "A compact insulated security booth with windows for visibility."
      },
      {
        "label": "Heating and Cooling",
        "detail": "Listed with air conditioning and heating for staff comfort."
      },
      {
        "label": "Quick Setup",
        "detail": "Delivered complete and ready to connect to power."
      }
    ],
    "bestFor": [
      "Gates and entrances",
      "Car parks and yards",
      "Event and site security"
    ],
    "related": [
      "blue-guard-booth-with-ac-and-heating",
      "light-gray-guard-booth-with-ac",
      "bw-guard-shack-with-ac-and-heating",
      "security-guard-shack-with-ac-and-heating",
      "stainless-steel-guard-shack-with-ac"
    ],
    "kw": "guard shack for sale",
    "vol": "320",
    "kd": "0",
    "h1": "Gray Guard Shack With AC for Sale"
  },
  {
    "description": [
      "If you are looking for a guard booth, the Blue Guard Booth With AC & Heating is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $3,420 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include insulated walls, air conditioning, heating, large windows. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this guard booth for sale",
    "metaPhrase": "a guard booth for sale",
    "summary": "The Blue Guard Booth With AC & Heating is a guard booth for sale, with insulated walls, air conditioning, heating. From $3,420, sales only.",
    "slug": "blue-guard-booth-with-ac-and-heating",
    "categoryPath": "/modified-shipping-containers/",
    "name": "Blue Guard Booth With AC & Heating",
    "shortName": "Blue Guard Booth With AC & Heating",
    "condition": "New, Built to Order",
    "price": 3420,
    "sizeLabel": "guard booth",
    "typeLabel": "guard booth",
    "image": "/images/atlas-blue-guard-booth-with-ac-and-heating.webp",
    "gallery": [
      "/images/atlas-g-684-1.webp",
      "/images/atlas-g-684-2.webp",
      "/images/atlas-g-684-3.webp",
      "/images/atlas-g-684-4.webp"
    ],
    "features": [
      {
        "label": "Insulated Booth",
        "detail": "A compact insulated security booth with windows for visibility."
      },
      {
        "label": "Heating and Cooling",
        "detail": "Listed with air conditioning and heating for staff comfort."
      },
      {
        "label": "Quick Setup",
        "detail": "Delivered complete and ready to connect to power."
      }
    ],
    "bestFor": [
      "Gates and entrances",
      "Car parks and yards",
      "Event and site security"
    ],
    "related": [
      "gray-guard-shack-with-ac",
      "light-gray-guard-booth-with-ac",
      "bw-guard-shack-with-ac-and-heating",
      "security-guard-shack-with-ac-and-heating",
      "stainless-steel-guard-shack-with-ac"
    ],
    "kw": "guard booth for sale",
    "vol": "320",
    "kd": "0",
    "h1": "Guard Booth for Sale: Blue Guard Booth With AC & Heating"
  },
  {
    "description": [
      "If you are looking for a portable guard shack, the Light Gray Guard Booth With AC is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $3,780 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include insulated walls, air conditioning, heating, large windows. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this portable guard shack",
    "metaPhrase": "a portable guard shack",
    "summary": "The Light Gray Guard Booth With AC is a portable guard shack, with insulated walls, air conditioning, heating. From $3,780, sales only.",
    "slug": "light-gray-guard-booth-with-ac",
    "categoryPath": "/modified-shipping-containers/",
    "name": "Light Gray Guard Booth With AC",
    "shortName": "Light Gray Guard Booth With AC",
    "condition": "New, Built to Order",
    "price": 3780,
    "sizeLabel": "guard booth",
    "typeLabel": "guard booth",
    "image": "/images/atlas-light-gray-guard-booth-with-ac.webp",
    "gallery": [
      "/images/atlas-g-673-1.webp",
      "/images/atlas-g-673-2.webp",
      "/images/atlas-g-673-3.webp",
      "/images/atlas-g-673-4.webp"
    ],
    "features": [
      {
        "label": "Insulated Booth",
        "detail": "A compact insulated security booth with windows for visibility."
      },
      {
        "label": "Heating and Cooling",
        "detail": "Listed with air conditioning and heating for staff comfort."
      },
      {
        "label": "Quick Setup",
        "detail": "Delivered complete and ready to connect to power."
      }
    ],
    "bestFor": [
      "Gates and entrances",
      "Car parks and yards",
      "Event and site security"
    ],
    "related": [
      "gray-guard-shack-with-ac",
      "blue-guard-booth-with-ac-and-heating",
      "bw-guard-shack-with-ac-and-heating",
      "security-guard-shack-with-ac-and-heating",
      "stainless-steel-guard-shack-with-ac"
    ],
    "kw": "portable guard shack",
    "vol": "390",
    "kd": "0",
    "h1": "Portable Guard Shack: Light Gray Guard Booth With AC"
  },
  {
    "description": [
      "If you are looking for a prefab guard house, the BW Guard Shack With AC & Heating is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $5,220 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include insulated walls, air conditioning, heating, large windows. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this prefab guard house",
    "metaPhrase": "a prefab guard house",
    "summary": "The BW Guard Shack With AC & Heating is a prefab guard house, with insulated walls, air conditioning, heating. From $5,220, sales only.",
    "slug": "bw-guard-shack-with-ac-and-heating",
    "categoryPath": "/modified-shipping-containers/",
    "name": "BW Guard Shack With AC & Heating",
    "shortName": "BW Guard Shack With AC & Heating",
    "condition": "New, Built to Order",
    "price": 5220,
    "sizeLabel": "guard booth",
    "typeLabel": "guard booth",
    "image": "/images/atlas-bw-guard-shack-with-ac-and-heating.webp",
    "gallery": [
      "/images/atlas-g-663-1.webp",
      "/images/atlas-g-663-2.webp",
      "/images/atlas-g-663-3.webp",
      "/images/atlas-g-663-4.webp"
    ],
    "features": [
      {
        "label": "Insulated Booth",
        "detail": "A compact insulated security booth with windows for visibility."
      },
      {
        "label": "Heating and Cooling",
        "detail": "Listed with air conditioning and heating for staff comfort."
      },
      {
        "label": "Quick Setup",
        "detail": "Delivered complete and ready to connect to power."
      }
    ],
    "bestFor": [
      "Gates and entrances",
      "Car parks and yards",
      "Event and site security"
    ],
    "related": [
      "gray-guard-shack-with-ac",
      "blue-guard-booth-with-ac-and-heating",
      "light-gray-guard-booth-with-ac",
      "security-guard-shack-with-ac-and-heating",
      "stainless-steel-guard-shack-with-ac"
    ],
    "kw": "prefab guard house",
    "vol": "210",
    "kd": "0",
    "h1": "Prefab Guard House: BW Guard Shack With AC & Heating"
  },
  {
    "description": [
      "If you are looking for a security guard booth, the Stainless Steel Guard Shack With AC is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $4,950 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include insulated walls, air conditioning, heating, large windows. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this security guard booth",
    "metaPhrase": "a security guard booth",
    "summary": "The Stainless Steel Guard Shack With AC is a security guard booth, with insulated walls, air conditioning, heating. From $4,950, sales only.",
    "slug": "stainless-steel-guard-shack-with-ac",
    "categoryPath": "/modified-shipping-containers/",
    "name": "Stainless Steel Guard Shack With AC",
    "shortName": "Stainless Steel Guard Shack With AC",
    "condition": "New, Built to Order",
    "price": 4950,
    "sizeLabel": "guard booth",
    "typeLabel": "guard booth",
    "image": "/images/atlas-stainless-steel-guard-shack-with-ac.webp",
    "gallery": [
      "/images/atlas-g-654-1.webp",
      "/images/atlas-g-654-2.webp",
      "/images/atlas-g-654-3.webp",
      "/images/atlas-g-654-4.webp"
    ],
    "features": [
      {
        "label": "Insulated Booth",
        "detail": "A compact insulated security booth with windows for visibility."
      },
      {
        "label": "Heating and Cooling",
        "detail": "Listed with air conditioning and heating for staff comfort."
      },
      {
        "label": "Quick Setup",
        "detail": "Delivered complete and ready to connect to power."
      }
    ],
    "bestFor": [
      "Gates and entrances",
      "Car parks and yards",
      "Event and site security"
    ],
    "related": [
      "gray-guard-shack-with-ac",
      "blue-guard-booth-with-ac-and-heating",
      "light-gray-guard-booth-with-ac"
    ],
    "kw": "security guard booth",
    "vol": "140",
    "kd": "0",
    "h1": "Security Guard Booth: Stainless Steel Guard Shack With AC"
  },
  {
    "description": [
      "If you are looking for a security booth, the Security Guard Shack With AC & Heating is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $8,010 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include insulated walls, air conditioning, heating, large windows. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this security booth",
    "metaPhrase": "a security booth",
    "summary": "The Security Guard Shack With AC & Heating is a security booth, with insulated walls, air conditioning, heating. From $8,010, sales only.",
    "slug": "security-guard-shack-with-ac-and-heating",
    "categoryPath": "/modified-shipping-containers/",
    "name": "Security Guard Shack With AC & Heating",
    "shortName": "Security Guard Shack With AC & Heating",
    "condition": "New, Built to Order",
    "price": 8010,
    "sizeLabel": "guard booth",
    "typeLabel": "guard booth",
    "image": "/images/atlas-security-guard-shack-with-ac-and-heating.webp",
    "gallery": [
      "/images/atlas-g-647-1.webp",
      "/images/atlas-g-647-2.webp",
      "/images/atlas-g-647-3.webp",
      "/images/atlas-g-647-4.webp"
    ],
    "features": [
      {
        "label": "Insulated Booth",
        "detail": "A compact insulated security booth with windows for visibility."
      },
      {
        "label": "Heating and Cooling",
        "detail": "Listed with air conditioning and heating for staff comfort."
      },
      {
        "label": "Quick Setup",
        "detail": "Delivered complete and ready to connect to power."
      }
    ],
    "bestFor": [
      "Gates and entrances",
      "Car parks and yards",
      "Event and site security"
    ],
    "related": [
      "gray-guard-shack-with-ac",
      "blue-guard-booth-with-ac-and-heating",
      "light-gray-guard-booth-with-ac"
    ],
    "kw": "security booth",
    "vol": "1300",
    "kd": "15",
    "h1": "Security Booth: Security Guard Shack With AC & Heating"
  },
  {
    "description": [
      "If you are looking for a shipping container with roll up door, the 20ft Container With Roll Up Doors is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $1,863 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include roll-up doors, side access doors. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this shipping container with roll up door",
    "metaPhrase": "a shipping container with roll up door",
    "summary": "The 20ft Container With Roll Up Doors is a shipping container with roll up door, with roll-up doors, side access doors. From $1,863, sales only.",
    "slug": "20ft-container-with-roll-up-doors",
    "categoryPath": "/20ft-shipping-containers-for-sale/",
    "name": "20ft Container With Roll Up Doors",
    "shortName": "20ft Container With Roll Up Doors",
    "condition": "New",
    "price": 1863,
    "sizeLabel": "20ft",
    "typeLabel": "shipping container",
    "image": "/images/atlas-20ft-container-with-roll-up-doors.webp",
    "gallery": [
      "/images/atlas-g-896-1.webp",
      "/images/atlas-g-896-2.webp",
      "/images/atlas-g-896-3.webp",
      "/images/atlas-g-896-4.webp"
    ],
    "features": [
      {
        "label": "Steel Container Build",
        "detail": "Corten steel shell with ISO corner castings, suited to storage, transport or conversion."
      },
      {
        "label": "Secure Doors",
        "detail": "Lockable door gear to protect what you store."
      },
      {
        "label": "Delivered in the Lower 48",
        "detail": "We arrange flatbed or tilt-bed delivery to your site."
      }
    ],
    "bestFor": [
      "Secure storage",
      "Job-site and farm use",
      "Conversion projects"
    ],
    "related": [
      "20ft-high-cube-custom-shipping-container-conversion",
      "20ft-custom-shipping-container-conversion",
      "20ft-used-shipping-container-1091"
    ],
    "kw": "shipping container with roll up door",
    "vol": "1000",
    "kd": "0",
    "h1": "Shipping Container with Roll Up Door: 20ft Container With Roll Up Doors"
  },
  {
    "description": [
      "If you are looking for a cubic container, the 12' Small Cubic Shipping Container is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $2,703 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include roll-up doors, large windows. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this cubic container",
    "metaPhrase": "a cubic container",
    "summary": "The 12' Small Cubic Shipping Container is a cubic container, with roll-up doors, large windows. From $2,703, sales only.",
    "slug": "12-small-cubic-shipping-container",
    "categoryPath": "/storage-containers-for-sale/",
    "name": "12' Small Cubic Shipping Container",
    "shortName": "12' Small Cubic Shipping Container",
    "condition": "New",
    "price": 2703,
    "sizeLabel": "small container",
    "typeLabel": "small container",
    "image": "/images/atlas-12-small-cubic-shipping-container.webp",
    "gallery": [
      "/images/atlas-g-862-1.webp",
      "/images/atlas-g-862-2.webp",
      "/images/atlas-g-862-3.webp",
      "/images/atlas-g-862-4.webp"
    ],
    "features": [
      {
        "label": "Compact Footprint",
        "detail": "Fits small yards, driveways and tight access."
      },
      {
        "label": "Weatherproof Steel",
        "detail": "Corten steel shell keeps the contents dry and secure."
      },
      {
        "label": "Easy Placement",
        "detail": "Light enough to be positioned with a small crane or tilt-bed."
      }
    ],
    "bestFor": [
      "Small-space storage",
      "Garden and workshop use",
      "Camping and temporary use"
    ],
    "related": [
      "8ft-small-cubic-shipping-container",
      "12ft-small-cubic-shipping-container",
      "7ft-small-cubic-shipping-container"
    ],
    "kw": "cubic container",
    "vol": "320",
    "kd": "1"
  },
  {
    "description": [
      "If you are looking for portable storage containers, the 8ft Small Cubic Shipping Container is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $2,320 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include large windows. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "Portable storage containers for sale: this model",
    "metaPhrase": "portable storage containers for sale",
    "summary": "The 8ft Small Cubic Shipping Container is one of our portable storage containers for sale, with large windows. From $2,320, sales only.",
    "slug": "8ft-small-cubic-shipping-container",
    "categoryPath": "/storage-containers-for-sale/",
    "name": "8ft Small Cubic Shipping Container",
    "shortName": "8ft Small Cubic Shipping Container",
    "condition": "New",
    "price": 2320,
    "sizeLabel": "8ft",
    "typeLabel": "small container",
    "image": "/images/atlas-8ft-small-cubic-shipping-container.webp",
    "gallery": [
      "/images/atlas-g-848-1.webp",
      "/images/atlas-g-848-2.webp",
      "/images/atlas-g-848-3.webp",
      "/images/atlas-g-848-4.webp"
    ],
    "features": [
      {
        "label": "Compact Footprint",
        "detail": "Fits small yards, driveways and tight access."
      },
      {
        "label": "Weatherproof Steel",
        "detail": "Corten steel shell keeps the contents dry and secure."
      },
      {
        "label": "Easy Placement",
        "detail": "Light enough to be positioned with a small crane or tilt-bed."
      }
    ],
    "bestFor": [
      "Small-space storage",
      "Garden and workshop use",
      "Camping and temporary use"
    ],
    "related": [
      "12-small-cubic-shipping-container",
      "12ft-small-cubic-shipping-container",
      "7ft-small-cubic-shipping-container"
    ],
    "kw": "portable storage containers for sale",
    "vol": "480",
    "kd": "11",
    "h1": "Portable Storage Containers for Sale: 8ft Small Cubic Shipping Container"
  },
  {
    "description": [
      "If you are looking for a 12 ft shipping container, the 12ft Small Cubic Shipping Container is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $2,551 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include large windows. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this 12 ft shipping container",
    "metaPhrase": "a 12 ft shipping container",
    "summary": "The 12ft Small Cubic Shipping Container is a 12 ft shipping container, with large windows. From $2,551, sales only.",
    "slug": "12ft-small-cubic-shipping-container",
    "categoryPath": "/storage-containers-for-sale/",
    "name": "12ft Small Cubic Shipping Container",
    "shortName": "12ft Small Cubic Shipping Container",
    "condition": "New",
    "price": 2551,
    "sizeLabel": "12ft",
    "typeLabel": "small container",
    "image": "/images/atlas-12ft-small-cubic-shipping-container.webp",
    "gallery": [
      "/images/atlas-g-839-1.webp",
      "/images/atlas-g-839-2.webp",
      "/images/atlas-g-839-3.webp",
      "/images/atlas-g-839-4.webp"
    ],
    "features": [
      {
        "label": "Compact Footprint",
        "detail": "Fits small yards, driveways and tight access."
      },
      {
        "label": "Weatherproof Steel",
        "detail": "Corten steel shell keeps the contents dry and secure."
      },
      {
        "label": "Easy Placement",
        "detail": "Light enough to be positioned with a small crane or tilt-bed."
      }
    ],
    "bestFor": [
      "Small-space storage",
      "Garden and workshop use",
      "Camping and temporary use"
    ],
    "related": [
      "12-small-cubic-shipping-container",
      "8ft-small-cubic-shipping-container",
      "7ft-small-cubic-shipping-container"
    ],
    "kw": "12 ft shipping container",
    "vol": "170",
    "kd": "0"
  },
  {
    "description": [
      "If you are looking for a mini shipping container, the 7ft Small Cubic Shipping Container is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $1,350 is the depot price, and delivery is quoted for your ZIP code.",
      "Full specifications are confirmed on your quote. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this mini shipping container",
    "metaPhrase": "a mini shipping container",
    "summary": "The 7ft Small Cubic Shipping Container is a mini shipping container. From $1,350, sales only.",
    "slug": "7ft-small-cubic-shipping-container",
    "categoryPath": "/storage-containers-for-sale/",
    "name": "7ft Small Cubic Shipping Container",
    "shortName": "7ft Small Cubic Shipping Container",
    "condition": "New",
    "price": 1350,
    "sizeLabel": "7ft",
    "typeLabel": "small container",
    "image": "/images/atlas-7ft-small-cubic-shipping-container.webp",
    "gallery": [
      "/images/atlas-g-822-1.webp",
      "/images/atlas-g-822-2.webp",
      "/images/atlas-g-822-3.webp",
      "/images/atlas-g-822-4.webp"
    ],
    "features": [
      {
        "label": "Compact Footprint",
        "detail": "Fits small yards, driveways and tight access."
      },
      {
        "label": "Weatherproof Steel",
        "detail": "Corten steel shell keeps the contents dry and secure."
      },
      {
        "label": "Easy Placement",
        "detail": "Light enough to be positioned with a small crane or tilt-bed."
      }
    ],
    "bestFor": [
      "Small-space storage",
      "Garden and workshop use",
      "Camping and temporary use"
    ],
    "related": [
      "12-small-cubic-shipping-container",
      "8ft-small-cubic-shipping-container",
      "12ft-small-cubic-shipping-container"
    ],
    "kw": "mini shipping container",
    "vol": "880",
    "kd": "0",
    "h1": "Mini Shipping Container: 7ft Small Cubic Shipping Container"
  },
  {
    "description": [
      "If you are looking for a small metal storage container, the 9ft Small Cubic Shipping Container is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $2,442 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include large windows. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this small metal storage container",
    "metaPhrase": "a small metal storage container",
    "summary": "The 9ft Small Cubic Shipping Container is a small metal storage container, with large windows. From $2,442, sales only.",
    "slug": "9ft-small-cubic-shipping-container",
    "categoryPath": "/storage-containers-for-sale/",
    "name": "9ft Small Cubic Shipping Container",
    "shortName": "9ft Small Cubic Shipping Container",
    "condition": "New",
    "price": 2442,
    "sizeLabel": "9ft",
    "typeLabel": "small container",
    "image": "/images/atlas-9ft-small-cubic-shipping-container.webp",
    "gallery": [
      "/images/atlas-g-808-1.webp",
      "/images/atlas-g-808-2.webp",
      "/images/atlas-g-808-3.webp",
      "/images/atlas-g-808-4.webp"
    ],
    "features": [
      {
        "label": "Compact Footprint",
        "detail": "Fits small yards, driveways and tight access."
      },
      {
        "label": "Weatherproof Steel",
        "detail": "Corten steel shell keeps the contents dry and secure."
      },
      {
        "label": "Easy Placement",
        "detail": "Light enough to be positioned with a small crane or tilt-bed."
      }
    ],
    "bestFor": [
      "Small-space storage",
      "Garden and workshop use",
      "Camping and temporary use"
    ],
    "related": [
      "12-small-cubic-shipping-container",
      "8ft-small-cubic-shipping-container",
      "12ft-small-cubic-shipping-container"
    ],
    "kw": "small metal storage container",
    "vol": "170",
    "kd": "0",
    "h1": "Small Metal Storage Container: 9ft Small Cubic Shipping Container"
  },
  {
    "description": [
      "If you are looking for a 2 bedroom container home, the 2 Bedroom Refurbished Shipping Container Home is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $19,699 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include 2 bedroom layout, insulated walls, air conditioning, a kitchen, a bathroom. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this 2 bedroom container home",
    "metaPhrase": "a 2 bedroom container home",
    "summary": "The 2 Bedroom Refurbished Shipping Container Home is a 2 bedroom container home, with 2 bedroom layout, insulated walls, air conditioning. From $19,699, sales only.",
    "slug": "2-bedroom-refurbished-shipping-container-home",
    "categoryPath": "/shipping-container-homes-for-sale/",
    "name": "2 Bedroom Refurbished Shipping Container Home",
    "shortName": "2 Bedroom Refurbished Shipping Container Home",
    "condition": "New, Built to Order",
    "price": 19699,
    "sizeLabel": "container home",
    "typeLabel": "container home",
    "image": "/images/atlas-2-bedroom-refurbished-shipping-container-home.webp",
    "gallery": [
      "/images/atlas-g-796-1.webp",
      "/images/atlas-g-796-2.webp",
      "/images/atlas-g-796-3.webp",
      "/images/atlas-g-796-4.webp"
    ],
    "features": [
      {
        "label": "Prefab Container Build",
        "detail": "Built off site, so installation on your property is quicker than a standard build."
      },
      {
        "label": "Insulated Living Space",
        "detail": "Fitted with insulation and interior finishes as described in the specification."
      },
      {
        "label": "Permits Apply",
        "detail": "Local zoning and building codes decide where it can be placed. Check with your planning office."
      }
    ],
    "bestFor": [
      "Tiny and guest homes",
      "Short-term rentals",
      "Accessory dwellings (check permits)"
    ],
    "related": [
      "luxury-3-bedroom-prefabricated-modular-container-home-villa",
      "luxury-1bhk-duplex-container-home-with-spacious-outdoor-deck",
      "4-bedroom-2-story-luxury-modular-container-home-villa"
    ],
    "kw": "2 bedroom container home",
    "vol": "720",
    "kd": "0"
  },
  {
    "description": [
      "If you are looking for a portable cabin, the 1 Bedroom Portable Cabin with Verandah is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $16,929 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include 1 bedroom layout, insulated walls, a kitchen, a bathroom, an outdoor deck or balcony. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this portable cabin",
    "metaPhrase": "a portable cabin",
    "summary": "The 1 Bedroom Portable Cabin with Verandah is a portable cabin, with 1 bedroom layout, insulated walls, a kitchen. From $16,929, sales only.",
    "slug": "1-bedroom-portable-cabin-with-verandah",
    "categoryPath": "/shipping-container-cabins/",
    "name": "1 Bedroom Portable Cabin with Verandah",
    "shortName": "1 Bedroom Portable Cabin with Verandah",
    "condition": "New, Built to Order",
    "price": 16929,
    "sizeLabel": "container cabin",
    "typeLabel": "container cabin",
    "image": "/images/atlas-1-bedroom-portable-cabin-with-verandah.webp",
    "gallery": [
      "/images/atlas-g-776-1.webp",
      "/images/atlas-g-776-2.webp",
      "/images/atlas-g-776-3.webp",
      "/images/atlas-g-776-4.webp"
    ],
    "features": [
      {
        "label": "Prefab Container Build",
        "detail": "Built off site, so installation on your property is quicker than a standard build."
      },
      {
        "label": "Insulated Living Space",
        "detail": "Fitted with insulation and interior finishes as described in the specification."
      },
      {
        "label": "Permits Apply",
        "detail": "Local zoning and building codes decide where it can be placed. Check with your planning office."
      }
    ],
    "bestFor": [
      "Tiny and guest homes",
      "Short-term rentals",
      "Accessory dwellings (check permits)"
    ],
    "related": [
      "custom-20ft-cozy-cabin-container-house"
    ],
    "kw": "portable cabin",
    "vol": "1900",
    "kd": "3"
  },
  {
    "description": [
      "If you are looking for a portable walk in cooler, the 20ft Refrigerated Container (Unit B) is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $4,320 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include insulated walls, a refrigeration unit. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this portable walk in cooler",
    "metaPhrase": "a portable walk in cooler",
    "summary": "The 20ft Refrigerated Container (Unit B) is a portable walk in cooler, with insulated walls, a refrigeration unit. From $4,320, sales only.",
    "slug": "20ft-refrigerated-container-unit-b",
    "categoryPath": "/shipping-containers-for-sale/",
    "name": "20ft Refrigerated Container (Unit B)",
    "shortName": "20ft Refrigerated Container (Unit B)",
    "condition": "New",
    "price": 4320,
    "sizeLabel": "20ft",
    "typeLabel": "refrigerated container",
    "image": "/images/atlas-20ft-refrigerated-container-unit-b.webp",
    "gallery": [
      "/images/atlas-g-939-1.webp",
      "/images/atlas-g-939-2.webp",
      "/images/atlas-g-939-3.webp",
      "/images/atlas-g-939-4.webp"
    ],
    "features": [
      {
        "label": "Temperature-Controlled",
        "detail": "Built-in refrigeration unit for chilled or frozen storage."
      },
      {
        "label": "Insulated Walls",
        "detail": "Insulated steel box holds the set temperature."
      },
      {
        "label": "Power Required",
        "detail": "Needs a suitable electrical supply on site. Confirm the requirement when you quote."
      }
    ],
    "bestFor": [
      "Food storage",
      "Events and catering",
      "Temperature-controlled stock"
    ],
    "related": [
      "20ft-refrigerated-container",
      "40ft-refrigerated-shipping-container",
      "10ft-refrigerated-shipping-container",
      "20ft-refrigerated-container-unit-a"
    ],
    "kw": "portable walk in cooler",
    "vol": "880",
    "kd": "0",
    "h1": "Portable Walk in Cooler: 20ft Refrigerated Container (Unit B)"
  },
  {
    "description": [
      "If you are looking for a refrigerated shipping container, the 20ft Refrigerated Container (Unit A) is one of the options we sell outright, with delivery across the lower 48 states. The starting price of $4,365 is the depot price, and delivery is quoted for your ZIP code.",
      "Listed features include insulated walls, a refrigeration unit. Specifications can vary by unit, so we confirm size, finish and inclusions with you before you order."
    ],
    "about": "About this refrigerated shipping container for sale",
    "metaPhrase": "a refrigerated shipping container for sale",
    "summary": "The 20ft Refrigerated Container (Unit A) is a refrigerated shipping container for sale, with insulated walls, a refrigeration unit. From $4,365, sales only.",
    "slug": "20ft-refrigerated-container-unit-a",
    "categoryPath": "/shipping-containers-for-sale/",
    "name": "20ft Refrigerated Container (Unit A)",
    "shortName": "20ft Refrigerated Container (Unit A)",
    "condition": "New",
    "price": 4365,
    "sizeLabel": "20ft",
    "typeLabel": "refrigerated container",
    "image": "/images/atlas-20ft-refrigerated-container-unit-a.webp",
    "gallery": [
      "/images/atlas-g-934-1.webp",
      "/images/atlas-g-934-2.webp",
      "/images/atlas-g-934-3.webp"
    ],
    "features": [
      {
        "label": "Temperature-Controlled",
        "detail": "Built-in refrigeration unit for chilled or frozen storage."
      },
      {
        "label": "Insulated Walls",
        "detail": "Insulated steel box holds the set temperature."
      },
      {
        "label": "Power Required",
        "detail": "Needs a suitable electrical supply on site. Confirm the requirement when you quote."
      }
    ],
    "bestFor": [
      "Food storage",
      "Events and catering",
      "Temperature-controlled stock"
    ],
    "related": [
      "20ft-refrigerated-container",
      "40ft-refrigerated-shipping-container",
      "10ft-refrigerated-shipping-container"
    ],
    "kw": "refrigerated shipping container for sale",
    "vol": "260",
    "kd": "0",
    "h1": "Refrigerated Shipping Container for Sale: 20ft Refrigerated Container (Unit A)"
  }
];

const cap = (s: string) => s.replace(/\b[a-z]/g, (c) => c.toUpperCase());

function toProduct(r: CatalogRow): ProductPageData {
  const priceText = `$${r.price.toLocaleString('en-US')}`;
  const kwTitle = r.kw ? cap(r.kw).replace(/\bFt\b/g, 'ft').replace(/\bIso\b/g, 'ISO').replace(/\bFor Sale$/, 'for Sale') : '';
  const longTitle = r.kw ? `${kwTitle} | ${r.shortName} ${priceText}` : '';
  const saleTitle = /for sale$/i.test(r.kw ?? '') ? `${kwTitle} | From ${priceText}` : `${kwTitle} for Sale | From ${priceText}`;
  const title = r.kw
    ? [longTitle, saleTitle, `${kwTitle} | From ${priceText}`].find((t) => t.length <= 60) ?? kwTitle
    : `${r.shortName} | From ${priceText}`;
  const phrase = r.metaPhrase ?? r.kw;
  const metaDescription = r.kw
    ? [
        `Looking for ${phrase}? The ${r.shortName} starts at ${priceText}. Sales only, delivered in the US. Get a delivered quote.`,
        `Looking for ${phrase}? The ${r.shortName} starts at ${priceText}. Sales only, US delivery. Get a quote.`,
        `Looking for ${phrase}? The ${r.shortName} starts at ${priceText}. Get a delivered quote.`,
      ].find((m) => m.length <= 155) ?? `Looking for ${phrase}? From ${priceText}, sales only. Get a delivered quote.`
    : `Buy a ${r.shortName} from ${priceText}. ${r.condition}, delivered in the US. Sales only. Get a delivered quote.`;
  return {
    slug: r.slug,
    path: `/products/${r.slug}/`,
    categoryPath: r.categoryPath,
    name: r.name,
    h1: r.h1 ?? r.name,
    title,
    metaDescription,
    primaryKeyword: r.kw ?? r.shortName.toLowerCase(),
    keywordVolume: r.vol ?? 'n/a',
    keywordKd: r.kd ?? 'n/a',
    supportingKeywords: [],
    condition: r.condition,
    sizeLabel: r.sizeLabel,
    priceFrom: r.price,
    image: r.image,
    gallery: r.gallery,
    imageAlt: `${r.shortName}, ${r.condition.toLowerCase()} ${r.typeLabel} for sale`,
    summary: r.summary,
    description: r.description,
    features: r.features,
    bestFor: r.bestFor,
    relatedProducts: r.related,
    aboutHeading: r.about ?? `About this ${r.typeLabel}`,
    noindex: r.kw ? undefined : true,
    faqs: [
      {
        question: 'Is delivery included in the starting price?',
        answer:
          'The starting price is the depot price. Delivery is quoted separately based on your ZIP code and site access. Request a delivered quote to see the full price.',
      },
      {
        question: 'Can the specification be changed?',
        answer: 'Many details can be adjusted. Tell us what you need when you request a quote and we will confirm what is possible.',
      },
    ],
  };
}

export const CATALOG_PRODUCTS: ProductPageData[] = ROWS.map(toProduct);
