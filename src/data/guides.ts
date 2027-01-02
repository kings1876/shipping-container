import { GuidePageData } from '../types/seo';
import { GUIDES_GROUP_1 } from './guideContent/g1';
import { GUIDES_GROUP_2 } from './guideContent/g2';
import { GUIDES_GROUP_3 } from './guideContent/g3';
import { GUIDES_GROUP_4 } from './guideContent/g4';
import { GUIDES_GROUP_5 } from './guideContent/g5';
import { GUIDES_GROUP_6 } from './guideContent/g6';
import { GUIDES_GROUP_7 } from './guideContent/g7';
import { GUIDES_GROUP_8 } from './guideContent/g8';
import { GUIDES_GROUP_9 } from './guideContent/g9';
import { GUIDES_GROUP_10 } from './guideContent/g10';
import { GUIDES_GROUP_11 } from './guideContent/g11';
import { GUIDES_GROUP_12 } from './guideContent/g12';
import { GUIDES_GROUP_13 } from './guideContent/g13';
import { GUIDES_GROUP_14 } from './guideContent/g14';
import { GUIDES_GROUP_15 } from './guideContent/g15';
import { GUIDES_GROUP_16 } from './guideContent/g16';
import { GUIDES_GROUP_17 } from './guideContent/g17';
import { GUIDES_GROUP_18 } from './guideContent/g18';

/**
 * The 15 buyer guides, in site order. Each has exactly one main keyword and two supporting keywords
 * (US volume >= 110, KD < 25). Prices in the copy are read live from the product data.
 */
export const GUIDE_PAGES: GuidePageData[] = [...GUIDES_GROUP_1, ...GUIDES_GROUP_2, ...GUIDES_GROUP_3, ...GUIDES_GROUP_4, ...GUIDES_GROUP_5, ...GUIDES_GROUP_6, ...GUIDES_GROUP_7, ...GUIDES_GROUP_8, ...GUIDES_GROUP_9, ...GUIDES_GROUP_10, ...GUIDES_GROUP_11, ...GUIDES_GROUP_12, ...GUIDES_GROUP_13, ...GUIDES_GROUP_14, ...GUIDES_GROUP_15, ...GUIDES_GROUP_16, ...GUIDES_GROUP_17, ...GUIDES_GROUP_18];

export const GUIDE_BY_SLUG: Record<string, GuidePageData> = Object.fromEntries(
  GUIDE_PAGES.map((g) => [g.slug, g]),
);
