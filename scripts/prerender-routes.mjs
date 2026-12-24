import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const templatePath = path.join(distDir, 'index.html');
const baseUrl = (process.env.VITE_PRODUCTION_URL || 'https://www.fortunenestresort.com').replace(/\/$/, '');

const routes = [
  {
    route: 'about/',
    title: 'About Us | Fortune Nest – Resort & Service Villa in Vythiri, Wayanad',
    description:
      'Discover the philosophy and peaceful forest ambience of Fortune Nest Resort and Service Villa in Thailakkunnu, Vythiri, Wayanad.',
  },
  {
    route: 'accommodation/',
    title: 'Accommodation | Fortune Nest – Vythiri, Wayanad',
    description:
      'Explore A-Frame Cottage, Valley Forest View Cottage, and Suite Room at Fortune Nest in Thailakkunnu, Vythiri, Wayanad.',
  },
  {
    route: 'accommodation/a-frame-cottage/',
    title: 'A-Frame Cottage | Fortune Nest, Vythiri',
    description:
      'A-Frame Cottage accommodating up to 3 guests with twin bed downstairs and an upstairs single-bed sky-view stay.',
  },
  {
    route: 'accommodation/valley-forest-view-cottage/',
    title: 'Valley Forest View Cottage | Fortune Nest, Vythiri',
    description:
      'Valley Forest View Cottage with Queen-sized bed and glass sliding door opening to a private forest balcony.',
  },
  {
    route: 'accommodation/suite-room/',
    title: 'Suite Room | Fortune Nest, Vythiri',
    description:
      'Suite Room with twin bed, sunlit bay window, and tranquil valley views at Fortune Nest, Vythiri.',
  },
  {
    route: 'experiences/',
    title: 'Experiences & Destinations | Fortune Nest – Vythiri, Wayanad',
    description:
      'Discover peaceful forest experiences at Fortune Nest and nearby Wayanad attractions including Pookode Lake, Lakkidi View Point, and En Ooru.',
  },
  {
    route: 'gallery/',
    title: 'Photo Gallery | Fortune Nest – Vythiri, Wayanad',
    description:
      'View authentic photographs of Fortune Nest Resort & Service Villa, cottages, forest walkways, and Wayanad surroundings.',
  },
  {
    route: 'contact/',
    title: 'Contact & Booking Enquiry | Fortune Nest – Vythiri, Wayanad',
    description:
      'Contact Fortune Nest Resort & Service Villa in Thailakkunnu, Vythiri, Wayanad via WhatsApp, telephone, or online booking enquiry.',
  },
  {
    route: 'privacy/',
    title: 'Privacy Policy | Fortune Nest – Vythiri, Wayanad',
    description:
      'Learn how Fortune Nest handles booking enquiry details and WhatsApp message transfers.',
  },
  {
    route: 'policies/',
    title: 'Guest Information & Policies | Fortune Nest – Vythiri, Wayanad',
    description:
      'Booking enquiry policy, check-in/out schedule, guest capacity, and property etiquette for Fortune Nest, Vythiri.',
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

// Copy index.html to 404.html as a fallback for GitHub Pages SPA navigation
fs.writeFileSync(path.join(distDir, '404.html'), template, 'utf8');

for (const item of routes) {
  const canonical = `${baseUrl}/${item.route}`;
  let html = template
    .replace(/<title>.*?<\/title>/s, `<title>${escapeHtml(item.title)}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/s,
      `<meta name="description" content="${escapeHtml(item.description)}" />`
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
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/s,
      `<link rel="canonical" href="${canonical}" />`
    );

  if (item.noindex) {
    html = html.replace(
      /<\/head>/i,
      `  <meta name="robots" content="noindex, nofollow" />\n  </head>`
    );
  }

  const outDir = path.join(distDir, item.route);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
}

console.log(`Prerendered ${routes.length} static route HTML files + 404.html in dist/`);
