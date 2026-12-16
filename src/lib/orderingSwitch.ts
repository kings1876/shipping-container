/**
 * Master switch for online ordering. Quote-only since 2026-12-18: product pages show the quote form instead of the
 * order form, and /api/order refuses orders. Set to true (and keep the CHECKOUT_ENABLED env vars on) to bring ordering back.
 */
export const ONLINE_ORDERING = false;
