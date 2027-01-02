export const CONTACT = {
  phone: '(240) 943-0823',
  phoneE164: '+12409430823',
  whatsapp: '(240) 943-0823',
  whatsappDigits: '12409430823',
  email: 'sales@steelridgecontainer.org',
  street: '1734 Elmview Drive',
  city: 'Houston',
  region: 'TX',
  postalCode: '77080',
  hours: 'Mon – Fri 7:00 AM – 6:00 PM · Sat 8:00 AM – 1:00 PM CT',
} as const;

export const CONTACT_ADDRESS = `${CONTACT.street}, ${CONTACT.city}, ${CONTACT.region} ${CONTACT.postalCode}, USA`;

export const WHATSAPP_URL = `https://wa.me/${CONTACT.whatsappDigits}?text=${encodeURIComponent(
  'Hi Steelridge Containers, I would like a free quote on a shipping container.',
)}`;
