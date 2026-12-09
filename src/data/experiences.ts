export interface ExperienceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

export interface DestinationItem {
  id: string;
  name: string;
  distanceNote: string;
  category: string;
  description: string;
  image: string;
}

export const propertyExperiences: ExperienceItem[] = [
  {
    id: 'peaceful-forest-ambience',
    title: 'Peaceful Forest Ambience',
    subtitle: 'Nature • Peace • Silence',
    description:
      'Wake to birdsong and rustling leaves in a quiet enclave away from highway traffic and urban rush.',
    image: '/images/property-exterior-deck.jpg',
  },
  {
    id: 'green-mountain-surroundings',
    title: 'Green Mountain Surroundings',
    subtitle: 'Western Ghats Serenity',
    description:
      'Surrounded by the lush hills and cool mist of Vythiri, offering refreshing mountain air throughout the day.',
    image: '/images/wayanad-hills.jpg',
  },
  {
    id: 'relaxing-nature-retreat',
    title: 'Relaxing Nature Retreat',
    subtitle: 'Unhurried Moments',
    description:
      'Stroll along elevated forest walkways, enjoy warm tea on the deck, and reconnect with a slower pace of life.',
    image: '/images/garden-pathway.jpg',
  },
  {
    id: 'comfortable-accommodation',
    title: 'Comfortable Accommodation',
    subtitle: 'Thoughtful Hospitality',
    description:
      'Clean, well-appointed rooms and villa spaces designed for restful sleep and everyday comfort.',
    image: '/images/room-forest-balcony.jpg',
  },
  {
    id: 'family-group-stays',
    title: 'Family and Group Stays',
    subtitle: 'Shared Memories',
    description:
      'Spacious villa layouts and peaceful outdoor corners suited for families and small groups travelling together.',
    image: '/images/room-green-ac.jpg',
  },
  {
    id: 'explore-wayanad',
    title: 'Explore Wayanad',
    subtitle: 'Gateway to Vythiri',
    description:
      'Conveniently situated in Thailakkunnu, Vythiri for easy day trips to Wayanad’s lakes, viewpoints, and biodiversity.',
    image: '/images/pookode-lake.jpg',
  },
];

export const wayanadDestinations: DestinationItem[] = [
  {
    id: 'pookode-lake',
    name: 'Pookode Lake',
    distanceNote: 'Vythiri Region, Wayanad',
    category: 'Freshwater Forest Lake',
    description:
      'A serene natural freshwater lake nestled amidst evergreen forest hills in Vythiri, known for tranquil walking paths and misty reflections.',
    image: '/images/pookode-lake.jpg',
  },
  {
    id: 'lakkidi-view-point',
    name: 'Lakkidi View Point',
    distanceNote: 'Gateway to Wayanad',
    category: 'Mountain Panorama',
    description:
      'Perched at the crest of the Thamarassery Ghat pass, Lakkidi offers sweeping views of misty valleys, winding hairpins, and lush Western Ghats peaks.',
    image: '/images/wayanad-hills.jpg',
  },
  {
    id: 'en-ooru-lakkidi',
    name: 'En Ooru (Tribal Village), Lakkidi',
    distanceNote: 'Lakkidi, Vythiri Region',
    category: 'Tribal Heritage Village',
    description:
      'A scenic hilltop tribal heritage village in Lakkidi showcasing Wayanad’s indigenous culture, traditional architecture, handicrafts, and misty valley views.',
    image: '/images/en-ooru-lakkidi.jpg',
  },
  {
    id: 'wayanad-biodiversity',
    name: 'Vythiri Rainforest & Biodiversity',
    distanceNote: 'Surrounding Thailakkunnu',
    category: 'Flora & Fauna',
    description:
      'The Western Ghats around Vythiri are home to rich birdlife, tropical canopy flora, and native wildlife such as the Malabar giant squirrel.',
    image: '/images/malabar-wildlife.jpg',
  },
];
