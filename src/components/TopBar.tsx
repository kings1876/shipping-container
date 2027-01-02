import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CONTACT, CONTACT_ADDRESS, WHATSAPP_URL } from '../lib/contact';

const item = 'inline-flex items-center gap-2 whitespace-nowrap';
const icon = 'w-4 h-4 text-orange-500 shrink-0';

export function TopBar() {
  return (
    <div className="bg-slate-900 text-slate-100 text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-center gap-x-8 gap-y-1">
        <a href={`tel:${CONTACT.phoneE164}`} className={`${item} hover:text-white`}>
          <Phone className={icon} aria-hidden="true" />
          {CONTACT.phone}
        </a>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={`${item} hover:text-white`}>
          <MessageCircle className={icon} aria-hidden="true" />
          WhatsApp
        </a>
        <a href={`mailto:${CONTACT.email}`} className={`${item} hover:text-white`}>
          <Mail className={icon} aria-hidden="true" />
          {CONTACT.email}
        </a>
        <span className={`${item} hidden md:inline-flex`}>
          <MapPin className={icon} aria-hidden="true" />
          {CONTACT_ADDRESS}
        </span>
        <span className={`${item} hidden lg:inline-flex`}>
          <Clock className={icon} aria-hidden="true" />
          {CONTACT.hours}
        </span>
      </div>
    </div>
  );
}
