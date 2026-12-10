export type GalleryCategory =
  | 'All'
  | 'Property Exterior'
  | 'Accommodation'
  | 'Gardens and Greenery'
  | 'Nature and Wildlife'
  | 'Surrounding Landscapes'
  | 'Guest Experiences';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  image: string;
  caption: string;
}

export const galleryCategories: GalleryCategory[] = [
  'All',
  'Property Exterior',
  'Accommodation',
  'Gardens and Greenery',
  'Nature and Wildlife',
  'Surrounding Landscapes',
  'Guest Experiences',
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'ext-1',
    title: 'Fortune Nest Forest Villa',
    category: 'Property Exterior',
    image: '/images/hero-fortune-nest.jpg',
    caption: 'Fortune Nest nestled amidst the tranquil greenery of Thailakkunnu, Vythiri.',
  },
  {
    id: 'ext-3',
    title: 'Fortune Nest Entrance Signage',
    category: 'Property Exterior',
    image: '/images/fortune-nest-signage.jpg',
    caption: 'Fortune Nest Resort & Service Villa – Nature • Peace • Silence.',
  },
  {
    id: 'acc-1',
    title: 'Valley Forest View Cottage',
    category: 'Accommodation',
    image: '/images/valley-bedroom-balcony.jpg',
    caption: 'Queen-sized bed opening via glass sliding door to a private forest-view balcony.',
  },
  {
    id: 'ext-4',
    title: 'Valley View Cottage Exterior',
    category: 'Property Exterior',
    image: '/images/valley-exterior.jpg',
    caption: 'Two-level forest cottage surrounded by tall trees in Thailakkunnu, Vythiri.',
  },
  {
    id: 'acc-2',
    title: 'Air-Conditioned Forest Room',
    category: 'Accommodation',
    image: '/images/room-green-ac.jpg',
    caption: 'Warm cove lighting and calm olive-green interiors designed for restful sleep.',
  },
  {
    id: 'acc-3',
    title: 'Suite Room',
    category: 'Accommodation',
    image: '/images/room-cozy-suite.jpg',
    caption: 'Twin-bed Suite Room featuring a sunlit bay window with valley views.',
  },
  {
    id: 'ext-2',
    title: 'Villa Exterior & Outdoor Deck',
    category: 'Property Exterior',
    image: '/images/property-exterior-deck.jpg',
    caption: 'Sunlit courtyard, elevated sit-out deck, and A-frame villa surrounded by forest trees.',
  },
  {
    id: 'grd-1',
    title: 'Forest Garden Pathway',
    category: 'Gardens and Greenery',
    image: '/images/garden-pathway.jpg',
    caption: 'Elevated forest walkway winding through lush trees and natural rock.',
  },
  {
    id: 'grd-2',
    title: 'Canopy Walkway',
    category: 'Gardens and Greenery',
    image: '/images/garden-walkway-canopy.jpg',
    caption: 'Peaceful tree-lined walkway overlooking the green Vythiri valley.',
  },
  {
    id: 'nat-1',
    title: 'Malabar Giant Squirrel',
    category: 'Nature and Wildlife',
    image: '/images/malabar-wildlife.jpg',
    caption: 'Wayanad’s iconic Malabar giant squirrel in the Western Ghats canopy.',
  },
  {
    id: 'lnd-1',
    title: 'Vythiri & Lakkidi Hills',
    category: 'Surrounding Landscapes',
    image: '/images/wayanad-hills.jpg',
    caption: 'Misty green mountain ridges surrounding the Vythiri valley.',
  },
  {
    id: 'exp-1',
    title: 'Pookode Lake Serenity',
    category: 'Guest Experiences',
    image: '/images/pookode-lake.jpg',
    caption: 'Peaceful forest lake excursion in the Vythiri region of Wayanad.',
  },
];
