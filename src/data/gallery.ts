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
    image: '/images/hero-forest-villa.jpg',
    caption: 'Fortune Nest nestled amidst the tranquil greenery of Thailakkunnu, Vythiri.',
  },
  {
    id: 'acc-1',
    title: 'Canopy Forest Suite',
    category: 'Accommodation',
    image: '/images/suite-canopy.jpg',
    caption: 'Warm wood interiors and forest-facing windows in the Canopy Forest Suite.',
  },
  {
    id: 'acc-2',
    title: 'Vythiri Family Villa Living',
    category: 'Accommodation',
    image: '/images/villa-family.jpg',
    caption: 'Spacious family living and veranda space opening onto the garden.',
  },
  {
    id: 'ext-2',
    title: 'Mist Garden Cottage',
    category: 'Property Exterior',
    image: '/images/cottage-mist.jpg',
    caption: 'Quiet cottage exterior surrounded by tropical ferns and morning mist.',
  },
  {
    id: 'grd-1',
    title: 'Shaded Garden Pathway',
    category: 'Gardens and Greenery',
    image: '/images/garden-pathway.jpg',
    caption: 'Stone walkway winding through lush greenery and shade trees.',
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
