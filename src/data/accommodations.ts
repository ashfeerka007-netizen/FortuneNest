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
    id: 'canopy-forest-suite',
    slug: 'canopy-forest-suite',
    name: 'Canopy Forest Suite',
    category: 'Private Suite',
    tagline: 'Wake up to filtered morning light and emerald forest views.',
    images: [
      '/images/suite-canopy.jpg',
      '/images/hero-forest-villa.jpg',
      '/images/garden-pathway.jpg',
    ],
    description:
      'A serene private suite framed by wide forest-facing windows, natural wood finishes, and calm earthy tones designed for restful mornings.',
    longDescription:
      'Designed for couples and solo travellers seeking stillness, the Canopy Forest Suite opens onto the lush greenery of Thailakkunnu. Crisp ivory linens, warm timber accents, and a quiet sit-out allow you to unwind to the natural rhythm of Vythiri.',
    guestCapacity: '2 Guests (1 Extra Bed on Request)',
    bedConfiguration: '1 King Size Bed',
    facilities: [
      'Forest-Facing Sit-Out',
      'En-suite Modern Bathroom',
      'Hot & Cold Water',
      'Complimentary Wi-Fi',
      'Tea & Coffee Kettle',
      'Daily Housekeeping',
    ],
    price: 'Tariff on Enquiry',
    availabilityStatus: 'Available',
    featured: true,
  },
  {
    id: 'vythiri-family-villa',
    slug: 'vythiri-family-villa',
    name: 'Vythiri Family Service Villa',
    category: 'Service Villa',
    tagline: 'Spacious comfort for families and small groups surrounded by nature.',
    images: [
      '/images/villa-family.jpg',
      '/images/hero-forest-villa.jpg',
      '/images/suite-canopy.jpg',
    ],
    description:
      'An inviting multi-room villa space with a shared living lounge and private veranda overlooking the quiet forest garden.',
    longDescription:
      'Ideal for families and close-knit groups, the Vythiri Family Service Villa blends the privacy of a homestay with thoughtful service. Gather on the shaded veranda, enjoy unhurried conversations in the living area, and step straight into the surrounding greenery.',
    guestCapacity: '4 – 6 Guests',
    bedConfiguration: '2 Bedrooms (King & Queen Beds)',
    facilities: [
      'Private Living & Dining Lounge',
      'Garden Veranda Seating',
      'En-suite Bathrooms',
      'Hot & Cold Water',
      'Complimentary Wi-Fi',
      'Dedicated Parking',
    ],
    price: 'Tariff on Enquiry',
    availabilityStatus: 'Available',
    featured: true,
  },
  {
    id: 'mist-garden-cottage',
    slug: 'mist-garden-cottage',
    name: 'Mist Garden Cottage',
    category: 'Garden Cottage',
    tagline: 'Tucked beside tropical ferns and shaded stone pathways.',
    images: [
      '/images/cottage-mist.jpg',
      '/images/garden-pathway.jpg',
      '/images/wayanad-hills.jpg',
    ],
    description:
      'A cozy, peaceful cottage nestled amidst garden foliage, offering privacy, cool mountain air, and a soothing natural backdrop.',
    longDescription:
      'Surrounded by coffee plants, ferns, and mature shade trees, the Mist Garden Cottage is a quiet sanctuary for reading, resting, and disconnecting from city noise. Experience cool Vythiri evenings and gentle morning mist right outside your door.',
    guestCapacity: '2 – 3 Guests',
    bedConfiguration: '1 Queen Size Bed',
    facilities: [
      'Private Garden Porch',
      'En-suite Bathroom',
      'Hot & Cold Water',
      'Complimentary Wi-Fi',
      'Wardrobe & Seating Nook',
      'Peaceful Garden Access',
    ],
    price: 'Tariff on Enquiry',
    availabilityStatus: 'On Request',
    featured: true,
  },
];
