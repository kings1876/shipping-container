export const CONTACT = {
  phone: '(240) 943-0823',
  phoneE164: '+12409430823',
  email: 'sales@steelridgecontainer.org',
  street: '65 Caron St',
  city: 'Manchester',
  region: 'NH',
  postalCode: '03103',
  hours: 'Mon – Fri: 7:00 AM – 6:00 PM CST',
} as const;

export const CONTACT_ADDRESS = `${CONTACT.street}, ${CONTACT.city}, ${CONTACT.region} ${CONTACT.postalCode}, USA`;
