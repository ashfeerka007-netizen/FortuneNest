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
  alt: string;
  caption: string;
  isPropertyPhoto: boolean;
  sourceLabel: 'Fortune Nest Property' | 'Surrounding Wayanad Region';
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
    title: 'Fortune Nest Resort & Service Villa',
    category: 'Property Exterior',
    image: '/images/hero-fortune-nest.jpg',
    alt: 'Fortune Nest Resort and Service Villa exterior surrounded by tall forest trees in Vythiri',
    caption: 'Fortune Nest nestled amidst the tranquil greenery of Thailakkunnu, Vythiri.',
    isPropertyPhoto: true,
    sourceLabel: 'Fortune Nest Property',
  },
  {
    id: 'ext-3',
    title: 'Fortune Nest Entrance Signage',
    category: 'Property Exterior',
    image: '/images/fortune-nest-signage.jpg',
    alt: 'Fortune Nest entrance signage wall featuring Nature Peace Silence tagline and Malabar giant squirrel emblem',
    caption: 'Fortune Nest – Nature • Peace • Silence.',
    isPropertyPhoto: true,
    sourceLabel: 'Fortune Nest Property',
  },
  {
    id: 'ext-2',
    title: 'A-Frame Cottage & Outdoor Deck',
    category: 'Property Exterior',
    image: '/images/property-exterior-deck.jpg',
    alt: 'A-Frame Cottage courtyard and elevated outdoor deck surrounded by sunlit forest trees',
    caption: 'Sunlit courtyard, elevated sit-out deck, and A-frame cottage surrounded by forest trees.',
    isPropertyPhoto: true,
    sourceLabel: 'Fortune Nest Property',
  },
  {
    id: 'ext-4',
    title: 'Valley View Cottage Exterior',
    category: 'Property Exterior',
    image: '/images/valley-exterior.jpg',
    alt: 'Two-level Valley Forest View Cottage exterior amidst tall green trees',
    caption: 'Two-level forest cottage surrounded by tall trees in Thailakkunnu, Vythiri.',
    isPropertyPhoto: true,
    sourceLabel: 'Fortune Nest Property',
  },
  {
    id: 'acc-1',
    title: 'Valley Forest View Cottage',
    category: 'Accommodation',
    image: '/images/valley-bedroom-balcony.jpg',
    alt: 'Valley Forest View Cottage bedroom with Queen bed and glass sliding balcony door',
    caption: 'Queen-sized bed opening via glass sliding door to a private forest-view balcony.',
    isPropertyPhoto: true,
    sourceLabel: 'Fortune Nest Property',
  },
  {
    id: 'acc-2',
    title: 'A-Frame Cottage Bedroom',
    category: 'Accommodation',
    image: '/images/aframe-bedroom.jpg',
    alt: 'A-Frame Cottage olive-green bedroom with air conditioning and twin bed',
    caption: 'Warm cove lighting and calm olive-green interiors designed for restful sleep.',
    isPropertyPhoto: true,
    sourceLabel: 'Fortune Nest Property',
  },
  {
    id: 'acc-3',
    title: 'Suite Room',
    category: 'Accommodation',
    image: '/images/room-cozy-suite.jpg',
    alt: 'Suite Room with twin bed, desk nook, and bay window',
    caption: 'Twin-bed Suite Room featuring a sunlit bay window with valley views.',
    isPropertyPhoto: true,
    sourceLabel: 'Fortune Nest Property',
  },
  {
    id: 'grd-1',
    title: 'Forest Garden Pathway',
    category: 'Gardens and Greenery',
    image: '/images/garden-pathway.jpg',
    alt: 'Elevated green-railed forest walkway over natural rock at Fortune Nest',
    caption: 'Elevated forest walkway winding through lush trees and natural rock.',
    isPropertyPhoto: true,
    sourceLabel: 'Fortune Nest Property',
  },
  {
    id: 'grd-2',
    title: 'Canopy Walkway',
    category: 'Gardens and Greenery',
    image: '/images/garden-walkway-canopy.jpg',
    alt: 'Tree-lined canopy walkway at Fortune Nest overlooking Vythiri greenery',
    caption: 'Peaceful tree-lined walkway overlooking the green Vythiri valley.',
    isPropertyPhoto: true,
    sourceLabel: 'Fortune Nest Property',
  },
  {
    id: 'nat-1',
    title: 'Malabar Giant Squirrel',
    category: 'Nature and Wildlife',
    image: '/images/malabar-wildlife.jpg',
    alt: 'Illustrative Western Ghats wildlife view of a Malabar giant squirrel on a mossy branch',
    caption: 'Representative Western Ghats wildlife: the Malabar giant squirrel native to Wayanad.',
    isPropertyPhoto: false,
    sourceLabel: 'Surrounding Wayanad Region',
  },
  {
    id: 'lnd-1',
    title: 'Vythiri & Lakkidi Hills',
    category: 'Surrounding Landscapes',
    image: '/images/wayanad-hills.jpg',
    alt: 'Misty mountain ridges of the Vythiri and Lakkidi valley in Wayanad',
    caption: 'Representative landscape of the misty green ridges surrounding Vythiri.',
    isPropertyPhoto: false,
    sourceLabel: 'Surrounding Wayanad Region',
  },
  {
    id: 'exp-1',
    title: 'Pookode Lake Serenity',
    category: 'Guest Experiences',
    image: '/images/pookode-lake.jpg',
    alt: 'Representative view of a serene freshwater forest lake in Vythiri, Wayanad',
    caption: 'Peaceful freshwater forest lake excursion in the Vythiri region of Wayanad.',
    isPropertyPhoto: false,
    sourceLabel: 'Surrounding Wayanad Region',
  },
];
