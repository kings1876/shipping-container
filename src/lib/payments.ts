/** Payment methods we accept. Details (account numbers, wallet addresses) are never on the site: our team sends them from /admin/ after an order. */
export const PAYMENT_METHODS = ['bank wire / ACH', 'Zelle', 'cryptocurrency'] as const;
