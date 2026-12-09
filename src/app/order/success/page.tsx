import type { Metadata } from 'next';
import { AppLink } from '../../../components/AppLink';
import { CONTACT } from '../../../lib/contact';

export const metadata: Metadata = {
  title: 'Order received | Steelridge Containers',
  robots: { index: false, follow: false },
};

export default function OrderSuccessPage() {
  return (
    <section className="bg-white">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h1 className="text-3xl font-bold text-slate-900">Thank you, your order is received</h1>
        <p className="mt-4 text-slate-600 leading-relaxed">
          A confirmation email is on its way. We will email you the payment details within one business day. Your order is
          confirmed once payment is received, and we will then schedule delivery.
        </p>
        <p className="mt-4 text-sm text-slate-600">
          Questions? Call {CONTACT.phone} or email{' '}
          <a className="text-orange-800 underline" href={`mailto:${CONTACT.email}`}>
            {CONTACT.email}
          </a>
          .
        </p>
        <AppLink
          to="/products/"
          className="mt-8 inline-flex items-center justify-center rounded-md bg-orange-700 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-800"
        >
          Keep browsing
        </AppLink>
      </div>
    </section>
  );
}
