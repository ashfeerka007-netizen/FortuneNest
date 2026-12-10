export interface Accommodation {
  id: string;
  slug: string;
  name: string;
  category: string;
  tagline: string;
  images: string[];
  description: string;
  longDescription: string;
  guestCapacity: string;
  bedConfiguration: string;
  facilities: string[];
  price?: string;
  availabilityStatus: 'Available' | 'Limited' | 'On Request';
  featured: boolean;
}

/**
 * ACCOMMODATION DATA
 * Add, edit, or remove accommodation categories here.
 * New entries automatically appear on the Home preview, Accommodation listing,
 * and generate their own dedicated detail page at /accommodation/:slug.
 */
export const accommodations: Accommodation[] = [
  {
    id: 'a-frame-cottage',
    slug: 'a-frame-cottage',
    name: 'A-Frame Cottage',
    category: 'A-Frame Cottage',
    tagline: 'Twin bed downstairs with an upstairs single-bed sky-view stay.',
    images: [
      '/images/property-exterior-deck.jpg',
      '/images/aframe-bedroom.jpg',
      '/images/aframe-loft-skyview.jpg',
      '/images/aframe-vanity-kettle.jpg',
      '/images/aframe-bathroom.jpg',
    ],
    description:
      'Our signature A-frame cottage accommodating up to 3 guests, featuring a twin bed arrangement and a cozy upstairs single-bed loft with a sky view.',
    longDescription:
      'Designed for small families or friends travelling together, the A-Frame Cottage pairs grounded forest comfort with a distinctive upstairs single-bed sky-view stay. Enjoy natural light, peaceful surroundings, and direct access to the sunlit courtyard and outdoor deck.',
    guestCapacity: 'Up to 3 Guests',
    bedConfiguration: 'Twin Bed + Upstairs Single Bed',
    facilities: [
      'Upstairs Sky-View Single Bed',
      'En-suite Modern Bathroom',
      'Hot & Cold Water',
      'Complimentary Wi-Fi',
      'Outdoor Deck Access',
      'Daily Housekeeping',
    ],
    price: 'Tariff on Enquiry',
    availabilityStatus: 'Available',
    featured: true,
  },
  {
    id: 'valley-forest-view-cottage',
    slug: 'valley-forest-view-cottage',
    name: 'Valley Forest View Cottage',
    category: 'Forest View Cottage',
    tagline: 'Queen-sized bed with a glass sliding door opening to the forest valley.',
    images: [
      '/images/valley-bedroom-balcony.jpg',
      '/images/valley-balcony-view.jpg',
      '/images/valley-bedroom-1.jpg',
      '/images/valley-bathroom.jpg',
      '/images/valley-exterior.jpg',
    ],
    description:
      'A serene cottage featuring a Queen-sized bed and a full glass sliding door that opens onto uninterrupted views of the green forest valley.',
    longDescription:
      'Wake up to mist drifting through the canopy right outside your glass sliding door. The Valley Forest View Cottage offers a comfortable Queen-sized bed, calm earthy tones, and a private balcony sit-out immersed in the quiet greenery of Thailakkunnu.',
    guestCapacity: '2 Guests',
    bedConfiguration: '1 Queen Sized Bed',
    facilities: [
      'Glass Sliding Door & Balcony',
      'Forest & Valley View',
      'En-suite Modern Bathroom',
      'Hot & Cold Water',
      'Complimentary Wi-Fi',
      'Wardrobe & Seating',
    ],
    price: 'Tariff on Enquiry',
    availabilityStatus: 'Available',
    featured: true,
  },
  {
    id: 'suite-room',
    slug: 'suite-room',
    name: 'Suite Room',
    category: 'Valley View Suite',
    tagline: 'Twin bed suite with a sunlit bay window and tranquil valley view.',
    images: [
      '/images/room-cozy-suite.jpg',
      '/images/suite-bay-window-front.jpg',
      '/images/suite-bay-window-angle.jpg',
      '/images/suite-bathroom.jpg',
    ],
    description:
      'A refined twin-bed suite room featuring a charming bay window overlooking the quiet Vythiri valley and surrounding greenery.',
    longDescription:
      'Thoughtfully appointed for restful mornings and unhurried evenings, the Suite Room combines a comfortable twin-bed setup with a peaceful bay window framing the lush valley below. Ideal for guests seeking quiet comfort in nature.',
    guestCapacity: '2 Guests',
    bedConfiguration: 'Twin Bed',
    facilities: [
      'Bay Window with Valley View',
      'Air Conditioning',
      'En-suite Modern Bathroom',
      'Hot & Cold Water',
      'Complimentary Wi-Fi',
      'Daily Housekeeping',
    ],
    price: 'Tariff on Enquiry',
    availabilityStatus: 'Available',
    featured: true,
  },
];
