export interface TravelGuide {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  category: string;
  readTime: string;
  publishedDate: string;
  coverImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  excerpt: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  relatedAccommodationSlug?: string;
}

export const travelGuides: TravelGuide[] = [
  {
    slug: 'places-to-visit-near-vythiri',
    title: 'Places to Visit Near Vythiri, Wayanad',
    seoTitle: 'Places to Visit Near Vythiri | Fortune Nest Wayanad Guide',
    seoDescription:
      'Explore calm nature viewpoints, freshwater lakes, and cultural attractions within easy reach of Vythiri and Fortune Nest Resort in Wayanad.',
    category: 'Local Destinations',
    readTime: '4 min read',
    publishedDate: '2026-12-26',
    coverImage: {
      src: '/images/pookode-lake.jpg',
      alt: 'Scenic freshwater Pookode Lake surrounded by forested hills near Vythiri, Wayanad',
      width: 1200,
      height: 800,
    },
    excerpt:
      'Vythiri sits at the gateway to Wayanad, making it easy to explore lakes, mist-covered viewpoints, and local heritage spots without long highway drives.',
    sections: [
      {
        heading: 'Pookode Lake — Quiet Morning Walks',
        paragraphs: [
          'Located in the Vythiri belt, Pookode Lake is a natural freshwater lake bordered by evergreen forest and a shaded walking trail. Visiting early in the morning lets you enjoy cool mist over the water before peak daytime crowds arrive.',
        ],
      },
      {
        heading: 'Lakkidi View Point & En Ooru Tribal Heritage Village',
        paragraphs: [
          'A short drive toward the Thamarassery ghat brings you to Lakkidi View Point, known for sweeping valley views across the Western Ghats. Nearby, En Ooru Tribal Heritage Village highlights Wayanad’s indigenous crafts, bamboo architecture, and hillside scenery.',
        ],
      },
      {
        heading: 'Returning to Forest Silence in Thailakkunnu',
        paragraphs: [
          'Staying in Thailakkunnu, Vythiri lets you combine unhurried sightseeing with quiet evenings back at Fortune Nest Resort, surrounded by tall shade trees rather than busy town traffic.',
        ],
      },
    ],
    relatedAccommodationSlug: 'valley-forest-view-cottage',
  },
  {
    slug: 'weekend-in-vythiri-wayanad',
    title: 'A Weekend in Vythiri, Wayanad',
    seoTitle: 'A Weekend in Vythiri, Wayanad | Fortune Nest Resort',
    seoDescription:
      'How to spend a relaxed two-night forest stay in Vythiri, Wayanad with unhurried mornings, scenic drives, and quiet evenings.',
    category: 'Weekend Itinerary',
    readTime: '4 min read',
    publishedDate: '2026-12-26',
    coverImage: {
      src: '/images/wayanad-hills.jpg',
      alt: 'Misty green hills of Vythiri and the Western Ghats in Wayanad, Kerala',
      width: 1200,
      height: 800,
    },
    excerpt:
      'A weekend in Vythiri works best when you leave room for slow mornings under the canopy instead of rushing between distant tourist checkpoints.',
    sections: [
      {
        heading: 'Day 1: Arrival, Forest Air & Unwinding',
        paragraphs: [
          'Arrive in Vythiri by afternoon, settle into your cottage or suite at Fortune Nest, and take an unhurried walk along the shaded garden pathways. The cooler microclimate of Thailakkunnu is ideal for relaxing on the outdoor deck or balcony.',
        ],
      },
      {
        heading: 'Day 2: Vythiri Highlights at an Easy Pace',
        paragraphs: [
          'Start with a morning visit to Pookode Lake, continue to Lakkidi View Point or En Ooru, and return by late afternoon so you still have quiet evening hours on the property.',
        ],
      },
    ],
    relatedAccommodationSlug: 'a-frame-cottage',
  },
  {
    slug: 'a-frame-cottage-experiences-in-wayanad',
    title: 'A-Frame Cottage Experiences in Wayanad',
    seoTitle: 'A-Frame Cottage Experiences in Wayanad | Fortune Nest',
    seoDescription:
      'Discover what makes an A-frame cottage stay in Vythiri, Wayanad special — high pitched roofs, natural light, sky-view loft sleeping, and forest calm.',
    category: 'Accommodation Guide',
    readTime: '3 min read',
    publishedDate: '2026-12-26',
    coverImage: {
      src: '/images/hero-fortune-nest.jpg',
      alt: 'A-frame cottage and forest service villa exterior at Fortune Nest Resort, Vythiri',
      width: 1672,
      height: 941,
    },
    excerpt:
      'Steep A-frame roofs and elevated wooden decks blend naturally into Vythiri’s rain-fed forest canopy while keeping interiors bright and comfortable.',
    sections: [
      {
        heading: 'Why A-Frame Architecture Suits Vythiri',
        paragraphs: [
          'Vythiri receives generous monsoon rain and morning mist. An A-frame roofline sheds rainwater effortlessly while creating a tall, airy interior volume.',
        ],
      },
      {
        heading: 'Inside Rose Villa at Fortune Nest',
        paragraphs: [
          'Rose Villa accommodates up to 3 guests with a comfortable twin bed arrangement downstairs and an upstairs single-bed sky-view stay looking out into the surrounding canopy, paired with an en-suite modern bathroom, air conditioning, and direct deck access.',
        ],
      },
    ],
    relatedAccommodationSlug: 'a-frame-cottage',
  },
  {
    slug: 'best-time-to-visit-wayanad',
    title: 'Best Time to Visit Wayanad',
    seoTitle: 'Best Time to Visit Wayanad | Seasonal Guide by Fortune Nest',
    seoDescription:
      'Compare Wayanad’s cool winter mornings, lush monsoon months, and pleasant post-monsoon greenery to choose the best season for your Vythiri stay.',
    category: 'Seasonal Planning',
    readTime: '4 min read',
    publishedDate: '2026-12-26',
    coverImage: {
      src: '/images/garden-walkway-canopy.jpg',
      alt: 'Shaded green garden walkway under forest trees at Fortune Nest in Vythiri',
      width: 1200,
      height: 800,
    },
    excerpt:
      'Vythiri’s elevation keeps it greener than the plains year-round, with each season offering a distinct rhythm for forest stays.',
    sections: [
      {
        heading: 'October to February: Cool & Crisp Mornings',
        paragraphs: [
          'Post-monsoon and winter months bring clear skies, comfortable daytime temperatures, and cool mornings — ideal for families, scenic drives, and outdoor sightseeing across Wayanad.',
        ],
      },
      {
        heading: 'June to September: Monsoon Mist & Quiet Retreats',
        paragraphs: [
          'Vythiri is famous for its lush monsoon greenery. If you enjoy rain on the trees, misty hills, and staying indoors with tea and quiet reading, the monsoon season offers deep calm.',
        ],
      },
      {
        heading: 'March to May: Shaded Canopy Escapes',
        paragraphs: [
          'Even during warmer summer months in Kerala, tree-shaded enclaves like Thailakkunnu remain noticeably calmer in the mornings and evenings.',
        ],
      },
    ],
  },
  {
    slug: 'planning-a-family-stay-in-vythiri',
    title: 'Planning a Family Stay in Vythiri',
    seoTitle: 'Planning a Family Stay in Vythiri | Fortune Nest Resort',
    seoDescription:
      'Practical tips for planning a comfortable family stay or small group getaway in Vythiri, Wayanad with direct booking guidance.',
    category: 'Family Travel',
    readTime: '3 min read',
    publishedDate: '2026-12-26',
    coverImage: {
      src: '/images/property-exterior-deck.jpg',
      alt: 'Fortune Nest outdoor deck and cottage courtyard suitable for family stays in Vythiri',
      width: 1200,
      height: 800,
    },
    excerpt:
      'Choosing a peaceful service villa or cottage in Vythiri helps families travel comfortably without crowded hotel corridors.',
    sections: [
      {
        heading: 'Selecting the Right Cottage or Suite',
        paragraphs: [
          'At Fortune Nest, small families of up to 3 guests often prefer Rose Villa (A-frame cottage with twin bed + upstairs sky-view single bed), while couples or parents seeking a quiet balcony choose Jasmine Villa or Lotus Villa.',
        ],
      },
      {
        heading: 'Confirming Check-In, Parking & Group Stays Directly',
        paragraphs: [
          'Enquiring directly via WhatsApp or telephone lets you confirm exact room availability, vehicle parking space, and any special family requirements before you travel.',
        ],
      },
    ],
    relatedAccommodationSlug: 'suite-room',
  },
];
