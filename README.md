# Fortune Nest – Resort & Service Villa

**Location:** Thailakkunnu, Vythiri, Wayanad, Kerala, India  
**Tagline:** Nature • Peace • Silence  
**Live Demo:** https://ashfeerka007-netizen.github.io/FortuneNest/

---

## Architecture & Content Management

All editable business details, room categories, gallery items, destinations, and policies are centralized in `src/data/`:

1. **Property, Contact, Map & Analytics Config** → `src/data/siteConfig.ts`
   - `productionUrl`: Base production URL used for canonical links, Open Graph URLs, and structured data.
   - `contact`: Primary & secondary telephone numbers, WhatsApp number, email (`emailConfirmed` flag).
   - `map`: Google Maps `placeId`, `coordinates`, `embedUrl`, `directionsUrl`, `roadAccessNote`, `parkingInfo`, `nearestLandmark`.
   - `analytics`: Optional GA4 configuration (never transmits personal guest data).
2. **Accommodations** → `src/data/accommodations.ts`
   - Centralized data model for *A-Frame Cottage*, *Valley Forest View Cottage*, and *Suite Room*.
3. **Experiences & Destinations** → `src/data/experiences.ts`
   - Property experiences and nearby Wayanad landmarks (*Pookode Lake*, *Lakkidi View Point*, *En Ooru (Tribal Heritage Village), Lakkidi*, *Vythiri Rainforest & Biodiversity*).
4. **Gallery** → `src/data/gallery.ts`
   - Categorized photos with `isPropertyPhoto` and `sourceLabel` distinguishing Fortune Nest photographs from regional/nature photographs.
5. **FAQs & Guest Policies** → `src/data/policies.ts`
   - Unconfirmed operational policies are flagged `confirmed: false` and excluded from production binding claims until approved by the owner.

### Future CMS / Admin Strategy
This static site deliberately avoids insecure frontend-only admin authentication. When an owner dashboard is needed later, connect a headless CMS (e.g., Sanity, Strapi, or Supabase) via build-time data fetching or authenticated API endpoints without exposing private credentials in client code.

---

## Image Optimization & Static Prerendering

- `node scripts/optimize-images.mjs`: Generates `640w` and `1280w` `.webp` derivatives in `public/images/` while preserving original `.jpg` files.
- `npm run build`: Runs `tsc -b`, `vite build`, and `node scripts/prerender-routes.mjs` to emit static HTML entry points for every route (`/`, `/about/`, `/accommodation/`, `/accommodation/<slug>/`, `/experiences/`, `/gallery/`, `/contact/`, `/privacy/`, `/policies/`) plus `dist/404.html` and `dist/sitemap.xml`.
- Legacy hash routes (e.g. `/#/accommodation/suite-room`) automatically redirect to clean subpath URLs.

---

## Development, Build & Deployment

```bash
npm ci           # Clean dependency install
npm run dev      # Start local dev server at http://localhost:5173/
npm run lint     # Run oxlint static checks
npm run build    # Type-check, bundle, and prerender static routes into dist/
npm run preview  # Preview production build locally
```

### Custom Domain Migration
Set `VITE_BASE_PATH=/` and `VITE_PRODUCTION_URL=https://yourdomain.com` during build, and update `productionUrl` in `src/data/siteConfig.ts`.

### Rollback Instructions
To revert to the previous production state on `main`:
```bash
git checkout main
git revert <commit-hash>
git push origin main
```
