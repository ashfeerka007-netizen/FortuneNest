export interface ExperienceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  isPropertyPhoto: boolean;
}

export interface DestinationItem {
  id: string;
  name: string;
  distanceNote: string;
  travelTimeNote: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  directionsUrl: string;
  isPropertyPhoto: false;
}

export const propertyExperiences: ExperienceItem[] = [
  {
    id: 'peaceful-forest-ambience',
    title: 'Peaceful Forest Ambience',
    subtitle: 'Nature • Peace • Silence',
    description:
      'Wake to birdsong and rustling leaves in a quiet enclave away from highway traffic and urban rush.',
    image: '/images/property-exterior-deck.jpg',
    imageAlt: 'Fortune Nest outdoor deck and cottage surrounded by forest trees',
    isPropertyPhoto: true,
  },
  {
    id: 'green-mountain-surroundings',
    title: 'Green Mountain Surroundings',
    subtitle: 'Western Ghats Serenity',
    description:
      'Surrounded by the lush hills and cool mist of Vythiri, offering refreshing mountain air throughout the day.',
    image: '/images/wayanad-hills.jpg',
    imageAlt: 'Misty green mountain ridges of the Western Ghats in Wayanad',
    isPropertyPhoto: false,
  },
  {
    id: 'relaxing-nature-retreat',
    title: 'Relaxing Nature Retreat',
    subtitle: 'Unhurried Moments',
    description:
      'Stroll along elevated forest walkways, enjoy warm tea on the deck, and reconnect with a slower pace of life.',
    image: '/images/garden-pathway.jpg',
    imageAlt: 'Elevated green-railed forest walkway at Fortune Nest',
    isPropertyPhoto: true,
  },
  {
    id: 'comfortable-accommodation',
    title: 'Comfortable Accommodation',
    subtitle: 'Thoughtful Hospitality',
    description:
      'Clean, well-appointed cottages and suite spaces designed for restful sleep and everyday comfort.',
    image: '/images/valley-bedroom-balcony.jpg',
    imageAlt: 'Valley Forest View Cottage bedroom opening to forest balcony',
    isPropertyPhoto: true,
  },
  {
    id: 'family-group-stays',
    title: 'Family and Group Stays',
    subtitle: 'Shared Memories',
    description:
      'Cottages and suite layouts suited for couples, families, and small groups travelling together.',
    image: '/images/aframe-bedroom.jpg',
    imageAlt: 'A-Frame Cottage bedroom interior at Fortune Nest',
    isPropertyPhoto: true,
  },
  {
    id: 'explore-wayanad',
    title: 'Explore Wayanad',
    subtitle: 'Gateway to Vythiri',
    description:
      'Conveniently situated in Thailakkunnu, Vythiri for day trips to Wayanad’s lakes, viewpoints, and biodiversity.',
    image: '/images/pookode-lake.jpg',
    imageAlt: 'Freshwater forest lake surrounded by green hills in Vythiri, Wayanad',
    isPropertyPhoto: false,
  },
];

export const wayanadDestinations: DestinationItem[] = [
  {
    id: 'pookode-lake',
    name: 'Pookode Lake',
    distanceNote: 'Vythiri Region, Wayanad',
    travelTimeNote: 'Exact distance & travel time shared on enquiry',
    category: 'Freshwater Forest Lake',
    description:
      'A serene natural freshwater lake nestled amidst evergreen forest hills in Vythiri, known for tranquil walking paths and misty reflections.',
    image: '/images/pookode-lake.jpg',
    imageAlt: 'Pookode Lake freshwater forest lake in Vythiri, Wayanad',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Pookode+Lake,+Vythiri,+Wayanad,+Kerala',
    isPropertyPhoto: false,
  },
  {
    id: 'lakkidi-view-point',
    name: 'Lakkidi View Point',
    distanceNote: 'Gateway to Wayanad',
    travelTimeNote: 'Exact distance & travel time shared on enquiry',
    category: 'Mountain Panorama',
    description:
      'Perched at the crest of the Thamarassery Ghat pass, Lakkidi offers sweeping views of misty valleys, winding hairpins, and lush Western Ghats peaks.',
    image: '/images/wayanad-hills.jpg',
    imageAlt: 'Misty Western Ghats mountain panorama near Lakkidi View Point, Wayanad',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Lakkidi+View+Point,+Wayanad,+Kerala',
    isPropertyPhoto: false,
  },
  {
    id: 'en-ooru-lakkidi',
    name: 'En Ooru (Tribal Heritage Village), Lakkidi',
    distanceNote: 'Lakkidi, Vythiri Region',
    travelTimeNote: 'Exact distance & travel time shared on enquiry',
    category: 'Tribal Heritage Village',
    description:
      'A scenic hilltop tribal heritage village in Lakkidi showcasing Wayanad’s indigenous culture, traditional architecture, handicrafts, and misty valley views.',
    image: '/images/en-ooru-lakkidi.jpg',
    imageAlt: 'En Ooru Tribal Heritage Village in Lakkidi overlooking Wayanad hills',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=En+Ooru+Tribal+Heritage+Village,+Lakkidi,+Wayanad',
    isPropertyPhoto: false,
  },
  {
    id: 'wayanad-biodiversity',
    name: 'Vythiri Rainforest & Biodiversity',
    distanceNote: 'Surrounding Thailakkunnu',
    travelTimeNote: 'Surrounding Western Ghats habitat',
    category: 'Flora & Fauna',
    description:
      'The Western Ghats around Vythiri are home to rich birdlife, tropical canopy flora, and native wildlife such as the Malabar giant squirrel.',
    image: '/images/malabar-wildlife.jpg',
    imageAlt: 'Malabar giant squirrel in the Western Ghats rainforest canopy',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Vythiri,+Wayanad,+Kerala',
    isPropertyPhoto: false,
  },
];
