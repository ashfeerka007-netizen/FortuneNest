export interface AccommodationImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Accommodation {
  id: string;
  slug: string;
  name: string;
  category: string;
  tagline: string;
  shortDescription: string;
  detailedDescription: string;
  maxGuests: number;
  guestCapacityLabel: string;
  bedConfiguration: string;
  verifiedAmenities: string[];
  coverImage: AccommodationImage;
  gallery: AccommodationImage[];
  tariffDisplay: string;
  enquiryStatus: string;
  accessibilityNotes: string;
  importantGuestInfo: string[];
}

export const accommodations: Accommodation[] = [
  {
    id: 'a-frame-cottage',
    slug: 'a-frame-cottage',
    name: 'A-Frame Cottage',
    category: 'A-Frame Cottage',
    tagline: 'Twin bed downstairs with an upstairs single-bed sky-view stay.',
    shortDescription:
      'Our signature A-frame cottage accommodating up to 3 guests, featuring a twin bed arrangement and a cozy upstairs single-bed loft with a sky view.',
    detailedDescription:
      'Designed for small families or friends travelling together, the A-Frame Cottage pairs grounded forest comfort with a distinctive upstairs single-bed sky-view stay. Enjoy natural light, peaceful surroundings, and direct access to the sunlit courtyard and outdoor deck.',
    maxGuests: 3,
    guestCapacityLabel: 'Up to 3 Guests',
    bedConfiguration: 'Twin Bed + Upstairs Single Bed',
    verifiedAmenities: [
      'Upstairs Sky-View Single Bed',
      'En-suite Modern Bathroom',
      'Air Conditioning',
      'Tea & Coffee Kettle',
      'Outdoor Deck Access',
      'Forest Surroundings',
    ],
    coverImage: {
      src: '/images/property-exterior-deck.jpg',
      alt: 'Fortune Nest A-Frame Cottage exterior with sunlit courtyard and outdoor deck surrounded by forest trees',
      width: 1200,
      height: 800,
    },
    gallery: [
      {
        src: '/images/property-exterior-deck.jpg',
        alt: 'A-Frame Cottage exterior, courtyard, and elevated outdoor deck at Fortune Nest',
        width: 1200,
        height: 800,
      },
      {
        src: '/images/aframe-bedroom.jpg',
        alt: 'A-Frame Cottage main bedroom with olive-green walls, air conditioning, and twin bed',
        width: 1200,
        height: 800,
      },
      {
        src: '/images/aframe-loft-skyview.jpg',
        alt: 'Upstairs A-Frame Cottage loft with single bed, sloped ceiling, pendant lights, and sky-view window',
        width: 800,
        height: 1200,
      },
      {
        src: '/images/aframe-vanity-kettle.jpg',
        alt: 'A-Frame Cottage vanity nook with illuminated mirror and electric kettle',
        width: 1200,
        height: 800,
      },
      {
        src: '/images/aframe-bathroom.jpg',
        alt: 'A-Frame Cottage en-suite modern bathroom with rain shower',
        width: 800,
        height: 1200,
      },
    ],
    tariffDisplay: 'Tariff on enquiry',
    enquiryStatus: 'Enquire for availability',
    accessibilityNotes:
      'Includes an internal staircase to the upstairs single-bed loft; ground-level bedroom access is via stepped courtyard paths.',
    importantGuestInfo: [
      'Maximum occupancy: 3 guests (including children).',
      'Enquiries are confirmed directly by Fortune Nest based on dates.',
    ],
  },
  {
    id: 'valley-forest-view-cottage',
    slug: 'valley-forest-view-cottage',
    name: 'Valley Forest View Cottage',
    category: 'Forest View Cottage',
    tagline: 'Queen-sized bed with a glass sliding door opening to the forest valley.',
    shortDescription:
      'A serene cottage featuring a Queen-sized bed and a full glass sliding door that opens onto uninterrupted views of the green forest valley.',
    detailedDescription:
      'Wake up to mist drifting through the canopy right outside your glass sliding door. The Valley Forest View Cottage offers a comfortable Queen-sized bed, calm earthy tones, and a private balcony sit-out immersed in the quiet greenery of Thailakkunnu.',
    maxGuests: 2,
    guestCapacityLabel: 'Up to 2 Guests',
    bedConfiguration: '1 Queen Sized Bed',
    verifiedAmenities: [
      'Glass Sliding Door & Private Balcony',
      'Forest & Valley View',
      'En-suite Modern Bathroom',
      'Rain Shower',
      'Wardrobe & Seating',
      'Quiet Forest Setting',
    ],
    coverImage: {
      src: '/images/valley-bedroom-balcony.jpg',
      alt: 'Valley Forest View Cottage bedroom with Queen-sized bed and glass sliding door opening to forest balcony',
      width: 1200,
      height: 800,
    },
    gallery: [
      {
        src: '/images/valley-bedroom-balcony.jpg',
        alt: 'Valley Forest View Cottage interior with Queen bed and glass sliding balcony door',
        width: 1200,
        height: 800,
      },
      {
        src: '/images/valley-balcony-view.jpg',
        alt: 'Private balcony overlooking dense green forest canopy at Fortune Nest',
        width: 1200,
        height: 800,
      },
      {
        src: '/images/valley-bedroom-1.jpg',
        alt: 'Valley Forest View Cottage bedroom with coffered ceiling, pendant lamps, and wardrobe',
        width: 1200,
        height: 800,
      },
      {
        src: '/images/valley-bathroom.jpg',
        alt: 'Valley Forest View Cottage en-suite bathroom with marble-style tiles and rain shower',
        width: 800,
        height: 1200,
      },
      {
        src: '/images/valley-exterior.jpg',
        alt: 'Two-level Valley Forest View Cottage exterior nestled among tall trees',
        width: 800,
        height: 1200,
      },
    ],
    tariffDisplay: 'Tariff on enquiry',
    enquiryStatus: 'Enquire for availability',
    accessibilityNotes:
      'Upper-level cottage accessed via exterior staircase; please enquire if step-free access is required.',
    importantGuestInfo: [
      'Maximum occupancy: 2 guests.',
      'Enquiries are confirmed directly by Fortune Nest based on dates.',
    ],
  },
  {
    id: 'suite-room',
    slug: 'suite-room',
    name: 'Suite Room',
    category: 'Valley View Suite',
    tagline: 'Twin bed suite with a sunlit bay window and tranquil valley view.',
    shortDescription:
      'A refined twin-bed suite room featuring a charming bay window overlooking the quiet Vythiri valley and surrounding greenery.',
    detailedDescription:
      'Thoughtfully appointed for restful mornings and unhurried evenings, the Suite Room combines a comfortable twin-bed setup with a peaceful bay window framing the lush valley below. Ideal for guests seeking quiet comfort in nature.',
    maxGuests: 2,
    guestCapacityLabel: 'Up to 2 Guests',
    bedConfiguration: 'Twin Bed',
    verifiedAmenities: [
      'Bay Window with Valley View',
      'En-suite Modern Bathroom',
      'Rain Shower',
      'Dedicated Desk & Storage',
      'Electric Kettle Tray',
      'Peaceful Garden Access',
    ],
    coverImage: {
      src: '/images/room-cozy-suite.jpg',
      alt: 'Fortune Nest Suite Room with twin bed, desk area, and bay window',
      width: 1200,
      height: 800,
    },
    gallery: [
      {
        src: '/images/room-cozy-suite.jpg',
        alt: 'Suite Room wide view showing twin bed, desk nook, and bay window',
        width: 1200,
        height: 800,
      },
      {
        src: '/images/suite-bay-window-front.jpg',
        alt: 'Suite Room front view showing twin bed and bay window ledge',
        width: 800,
        height: 1200,
      },
      {
        src: '/images/suite-bay-window-angle.jpg',
        alt: 'Suite Room angled view showing green coffered ceiling and bay window',
        width: 800,
        height: 1200,
      },
      {
        src: '/images/suite-bathroom.jpg',
        alt: 'Suite Room modern en-suite bathroom with rain shower',
        width: 800,
        height: 1200,
      },
    ],
    tariffDisplay: 'Tariff on enquiry',
    enquiryStatus: 'Enquire for availability',
    accessibilityNotes: 'Accessed via property courtyard and garden walkways.',
    importantGuestInfo: [
      'Maximum occupancy: 2 guests.',
      'Enquiries are confirmed directly by Fortune Nest based on dates.',
    ],
  },
];
