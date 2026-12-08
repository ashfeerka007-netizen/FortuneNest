# Fortune Nest – Service Villa & Homestay

**Location:** Thailakkunnu, Vythiri, Wayanad, Kerala, India  
**Tagline:** Nature • Peace • Silence

## Easy Content Management for the Property Owner

All property details, room categories, gallery photos, and contact numbers are stored in clean, editable TypeScript data files inside `src/data/`:

1. **Contact, WhatsApp, Email & Google Maps** → `src/data/siteConfig.ts`
   - Update `phoneDisplay`, `phoneHref`, `whatsappNumber`, `email`, and `map.embedUrl` / `map.directionsUrl`.
2. **Rooms & Villa Categories** → `src/data/accommodations.ts`
   - Add, edit, or remove rooms in the `accommodations` array. Each entry automatically renders on the Home preview, Accommodation page, and its own `/accommodation/<slug>` detail page.
3. **Gallery Photos** → `src/data/gallery.ts` and `public/images/`
   - Replace placeholder/generated images in `public/images/` with actual photographs of Fortune Nest (keeping the same filenames or updating paths in `src/data/gallery.ts` and `src/data/accommodations.ts`).
4. **Experiences & Wayanad Attractions** → `src/data/experiences.ts`
   - Update or verify nearby Wayanad destinations and distances.

## Development & Build

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Type-check and build production bundle in dist/
npm run preview  # Preview production build
```
