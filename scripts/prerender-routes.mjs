import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const templatePath = path.join(distDir, 'index.html');
const baseUrl = (process.env.VITE_PRODUCTION_URL || 'https://www.fortunenestresort.com').replace(/\/$/, '');
const today = '2026-12-26';

const routes = [
  {
    route: '',
    title: 'Fortune Nest Resort | Forest Stay in Vythiri, Wayanad',
    description:
      'Discover a peaceful forest retreat in Vythiri, Wayanad. Explore A-frame cottages, forest-view accommodation and comfortable stays. Enquire directly.',
    priority: '1.0',
    ogImage: '/images/hero-fortune-nest.jpg',
  },
  {
    route: 'about/',
    title: 'About Fortune Nest Resort | Service Villa in Vythiri, Wayanad',
    description:
      'Discover the calm forest philosophy of Fortune Nest Resort & Service Villa in Thailakkunnu, Vythiri, Wayanad, Kerala — a nature retreat built for peaceful family stays.',
    priority: '0.8',
    ogImage: '/images/property-exterior-deck.jpg',
  },
  {
    route: 'accommodation/',
    title: 'Forest Cottages & Rooms in Vythiri | Fortune Nest Resort',
    description:
      'Explore A-frame cottages, forest-view cottages, and valley view suites at Fortune Nest Resort in Thailakkunnu, Vythiri, Wayanad. Ideal for family stays and nature retreats.',
    priority: '0.9',
    ogImage: '/images/hero-fortune-nest.jpg',
  },
  {
    route: 'accommodation/a-frame-cottage/',
    title: 'A-Frame Cottage in Vythiri, Wayanad | Fortune Nest',
    description:
      'Our signature A-frame cottage accommodating up to 3 guests, featuring a twin bed arrangement and a cozy upstairs single-bed loft with a sky view.',
    priority: '0.8',
    ogImage: '/images/property-exterior-deck.jpg',
  },
  {
    route: 'accommodation/valley-forest-view-cottage/',
    title: 'Forest View Cottage in Vythiri | Fortune Nest Wayanad',
    description:
      'Jasmine Villa with Queen-sized bed and glass sliding door opening to a private forest balcony at Fortune Nest, Vythiri.',
    priority: '0.8',
    ogImage: '/images/valley-bedroom-balcony.jpg',
  },
  {
    route: 'accommodation/suite-room/',
    title: 'Valley View Suite in Vythiri | Fortune Nest Resort',
    description:
      'Lotus Villa with twin bed, sunlit bay window, and tranquil valley views at Fortune Nest, Vythiri.',
    priority: '0.8',
    ogImage: '/images/suite-bay-window-front.jpg',
  },
  {
    route: 'experiences/',
    title: 'Places to Visit Near Vythiri, Wayanad | Fortune Nest',
    description:
      'Discover peaceful forest experiences at Fortune Nest Resort and nearby Wayanad attractions including Pookode Lake, Lakkidi View Point, and En Ooru Tribal Village.',
    priority: '0.8',
    ogImage: '/images/pookode-lake.jpg',
  },
  {
    route: 'gallery/',
    title: 'Property & Cottage Photo Gallery | Fortune Nest Wayanad',
    description:
      'View authentic photographs of Fortune Nest Resort & Service Villa, A-frame and forest-view cottages, garden walkways, and Wayanad surroundings.',
    priority: '0.7',
    ogImage: '/images/hero-fortune-nest.jpg',
  },
  {
    route: 'guides/',
    title: 'Vythiri & Wayanad Travel Guides | Fortune Nest Resort',
    description:
      'Read practical Wayanad travel guides on places to visit near Vythiri, A-frame cottage stays, seasonal weather, and planning a peaceful family stay.',
    priority: '0.7',
    ogImage: '/images/wayanad-hills.jpg',
  },
  {
    route: 'guides/places-to-visit-near-vythiri/',
    title: 'Places to Visit Near Vythiri | Fortune Nest Wayanad Guide',
    description:
      'Explore calm nature viewpoints, freshwater lakes, and cultural attractions within easy reach of Vythiri and Fortune Nest Resort in Wayanad.',
    priority: '0.6',
    ogImage: '/images/pookode-lake.jpg',
  },
  {
    route: 'guides/weekend-in-vythiri-wayanad/',
    title: 'A Weekend in Vythiri, Wayanad | Fortune Nest Resort',
    description:
      'How to spend a relaxed two-night forest stay in Vythiri, Wayanad with unhurried mornings, scenic drives, and quiet evenings.',
    priority: '0.6',
    ogImage: '/images/wayanad-hills.jpg',
  },
  {
    route: 'guides/a-frame-cottage-experiences-in-wayanad/',
    title: 'A-Frame Cottage Experiences in Wayanad | Fortune Nest',
    description:
      'Discover what makes an A-frame cottage stay in Vythiri, Wayanad special — high pitched roofs, natural light, sky-view loft sleeping, and forest calm.',
    priority: '0.6',
    ogImage: '/images/hero-fortune-nest.jpg',
  },
  {
    route: 'guides/best-time-to-visit-wayanad/',
    title: 'Best Time to Visit Wayanad | Seasonal Guide by Fortune Nest',
    description:
      'Compare Wayanad’s cool winter mornings, lush monsoon months, and pleasant post-monsoon greenery to choose the best season for your Vythiri stay.',
    priority: '0.6',
    ogImage: '/images/garden-walkway-canopy.jpg',
  },
  {
    route: 'guides/planning-a-family-stay-in-vythiri/',
    title: 'Planning a Family Stay in Vythiri | Fortune Nest Resort',
    description:
      'Practical tips for planning a comfortable family stay or small group getaway in Vythiri, Wayanad with direct booking guidance.',
    priority: '0.6',
    ogImage: '/images/property-exterior-deck.jpg',
  },
  {
    route: 'contact/',
    title: 'Contact & Booking Enquiries | Fortune Nest Resort',
    description:
      'Contact Fortune Nest Resort & Service Villa in Thailakkunnu, Vythiri, Wayanad via WhatsApp, phone, or direct booking enquiry.',
    priority: '0.9',
    ogImage: '/images/hero-fortune-nest.jpg',
  },
  {
    route: 'privacy/',
    title: 'Privacy Policy | Fortune Nest – Vythiri, Wayanad',
    description:
      'Learn how Fortune Nest handles booking enquiry details and WhatsApp message transfers.',
    priority: '0.4',
    ogImage: '/images/hero-fortune-nest.jpg',
  },
  {
    route: 'policies/',
    title: 'Guest Information & Policies | Fortune Nest – Vythiri, Wayanad',
    description:
      'Booking enquiry policy, check-in/out schedule, guest capacity, and property etiquette for Fortune Nest, Vythiri.',
    priority: '0.4',
    ogImage: '/images/hero-fortune-nest.jpg',
  },
  {
    route: 'admin/',
    title: 'Owner Booking Desk | Fortune Nest',
    description: 'Authorized owner booking management dashboard for Fortune Nest.',
    noindex: true,
  },
];

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

const template = fs.readFileSync(templatePath, 'utf8');

// Copy index.html to 404.html (with noindex so error pages aren't indexed)
const notFoundHtml = template.replace(
  /<\/head>/i,
  '  <meta name="robots" content="noindex, nofollow" />\n  </head>'
);
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');

for (const item of routes) {
  if (item.route === '') continue; // root index.html already built by Vite
  const canonical = `${baseUrl}/${item.route}`;
  const ogImgAbs = item.ogImage ? `${baseUrl}${item.ogImage}` : `${baseUrl}/images/hero-fortune-nest.jpg`;

  let html = template
    .replace(/<title>.*?<\/title>/s, `<title>${escapeHtml(item.title)}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/s,
      `<meta name="description" content="${escapeHtml(item.description)}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/s,
      `<meta property="og:url" content="${canonical}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/s,
      `<meta property="og:title" content="${escapeHtml(item.title)}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/s,
      `<meta property="og:description" content="${escapeHtml(item.description)}" />`
    )
    .replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/s,
      `<meta property="og:image" content="${ogImgAbs}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/s,
      `<meta name="twitter:title" content="${escapeHtml(item.title)}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/s,
      `<meta name="twitter:description" content="${escapeHtml(item.description)}" />`
    )
    .replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/s,
      `<meta name="twitter:image" content="${ogImgAbs}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/s,
      `<link rel="canonical" href="${canonical}" />`
    );

  if (item.noindex) {
    html = html.replace(
      /<\/head>/i,
      '  <meta name="robots" content="noindex, nofollow" />\n  </head>'
    );
  }

  const outDir = path.join(distDir, item.route);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
}

// Auto-generate valid sitemap.xml strictly from indexable public routes (excludes /admin/ & 404.html)
const sitemapEntries = routes
  .filter((r) => !r.noindex)
  .map((r) => {
    const loc = r.route ? `${baseUrl}/${r.route}` : `${baseUrl}/`;
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${r.priority || '0.7'}</priority>\n  </url>`;
  })
  .join('\n');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>\n`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.resolve('public', 'sitemap.xml'), sitemapXml, 'utf8');

console.log(`Prerendered ${routes.length - 1} sub-routes + root + 404.html + sitemap.xml (${routes.filter((r) => !r.noindex).length} URLs)`);
