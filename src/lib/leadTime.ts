import { ProductPageData } from '../types/seo';

/** Built-to-order products (container homes, pools and similar) are made after the order: days until ready to ship. */
export const BUILD_DAYS = { min: 7, max: 14 } as const;

export const isBuiltToOrder = (p: Pick<ProductPageData, 'condition'>) => /built to order/i.test(p.condition);

export const buildTimeNote = `Built to order: ready to ship ${BUILD_DAYS.min} to ${BUILD_DAYS.max} days after payment, plus delivery time.`;
