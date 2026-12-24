export interface SiteConfig {
  productionUrl: string;
  googleSearchConsoleVerification: string;
  analytics: {
    ga4MeasurementId: string;
    enabled: boolean;
  };
  propertyName: string;
  propertySubtitle: string;
  tagline: string;
  supportingStatement: string;
  locationShort: string;
  addressLines: string[];
  fullAddressText: string;
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    secondaryPhoneDisplay: string;
    secondaryPhoneHref: string;
    whatsappNumber: string;
    email: string;
    emailConfirmed: boolean;
  };
  map: {
    placeId: string;
    coordinates: {
      lat: number | null;
      lng: number | null;
    };
    isExactLocationConfirmed: boolean;
    embedUrl: string;
    directionsUrl: string;
    coordinatesLabel: string;
    roadAccessNote: string;
    parkingInfo: string;
    nearestLandmark: string;
  };
  checkInOut: {
    checkIn: string;
    checkOut: string;
    confirmedByOwner: boolean;
  };
  social: {
    instagram?: string;
    facebook?: string;
    googleBusinessProfile?: string;
  };
}

/**
 * CENTRALIZED OWNER CONFIGURATION
 * Update productionUrl, contact details, Google Maps Place ID / coordinates,
 * analytics IDs, and check-in/out timings in this single file.
 */
export const siteConfig: SiteConfig = {
  productionUrl: 'https://ashfeerka007-netizen.github.io/FortuneNest',
  googleSearchConsoleVerification: '',
  analytics: {
    ga4MeasurementId: '',
    enabled: false,
  },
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
  fullAddressText:
    'Fortune Nest – Resort & Service Villa, Thailakkunnu, Vythiri, Wayanad, Kerala, India',
  contact: {
    phoneDisplay: '+91 99463 54989',
    phoneHref: 'tel:+919946354989',
    secondaryPhoneDisplay: '+91 99469 24750',
    secondaryPhoneHref: 'tel:+919946924750',
    whatsappNumber: '919946354989',
    email: 'stay@fortunenestwayanad.com',
    emailConfirmed: false, // Launch blocker: confirm official email with owner
  },
  map: {
    // Launch blocker: replace with owner-verified Google Maps Place ID & exact coordinates
    placeId: '',
    coordinates: {
      lat: null,
      lng: null,
    },
    isExactLocationConfirmed: false,
    embedUrl:
      'https://www.google.com/maps?q=Thailakkunnu,+Vythiri,+Wayanad,+Kerala,+India&output=embed',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Thailakkunnu,+Vythiri,+Wayanad,+Kerala,+India',
    coordinatesLabel: 'Thailakkunnu, Vythiri, Wayanad',
    roadAccessNote:
      'Accessible via Vythiri – Thailakkunnu local road. Exact pin and approach guidance are shared upon enquiry.',
    parkingInfo: 'On-site guest parking available (confirm vehicle count when enquiring).',
    nearestLandmark: 'Thailakkunnu, Vythiri (Wayanad)',
  },
  checkInOut: {
    checkIn: '01:00 PM',
    checkOut: '11:00 AM',
    confirmedByOwner: false, // Confirm final check-in / check-out hours with owner
  },
  social: {
    instagram: '',
    facebook: '',
    googleBusinessProfile: '',
  },
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    'Hello Fortune Nest, I would like to enquire about availability and tariff at your Vythiri, Wayanad property.';
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${text}`;
}
