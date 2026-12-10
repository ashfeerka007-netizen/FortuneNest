export interface SiteConfig {
  propertyName: string;
  propertySubtitle: string;
  tagline: string;
  supportingStatement: string;
  locationShort: string;
  addressLines: string[];
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    secondaryPhoneDisplay?: string;
    secondaryPhoneHref?: string;
    whatsappNumber: string; // Digits only with country code, e.g. "919946354989"
    email: string;
  };
  map: {
    embedUrl: string;
    directionsUrl: string;
    coordinatesLabel: string;
  };
  checkInOut: {
    checkIn: string;
    checkOut: string;
  };
  social: {
    instagram?: string;
    facebook?: string;
  };
}

/**
 * OWNER CONFIGURATION FILE
 * Update phone numbers, WhatsApp number, email, and map links here.
 * Changes automatically reflect across the entire website.
 */
export const siteConfig: SiteConfig = {
  propertyName: 'FORTUNE NEST',
  propertySubtitle: 'RESORT & SERVICE VILLA',
  tagline: 'Nature • Peace • Silence',
  supportingStatement: 'A Peaceful Forest Ambience.',
  locationShort: 'Thailakkunnu, Vythiri, Wayanad, Kerala.',
  addressLines: [
    'Fortune Nest – Resort & Service Villa',
    'Thailakkunnu, Vythiri,',
    'Wayanad, Kerala, India',
  ],
  contact: {
    phoneDisplay: '+91 99463 54989',
    phoneHref: 'tel:+919946354989',
    secondaryPhoneDisplay: '+91 99469 24750',
    secondaryPhoneHref: 'tel:+919946924750',
    whatsappNumber: '919946354989',
    email: 'stay@fortunenestwayanad.com',
  },
  map: {
    embedUrl:
      'https://www.google.com/maps?q=Thailakkunnu,+Vythiri,+Wayanad,+Kerala,+India&output=embed',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Thailakkunnu,+Vythiri,+Wayanad,+Kerala,+India',
    coordinatesLabel: 'Thailakkunnu, Vythiri, Wayanad',
  },
  checkInOut: {
    checkIn: '01:00 PM',
    checkOut: '11:00 AM',
  },
  social: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
  },
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    'Hello Fortune Nest, I would like to enquire about availability and booking at your Vythiri, Wayanad property.';
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${text}`;
}
