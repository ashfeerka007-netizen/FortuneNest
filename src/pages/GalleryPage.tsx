import { useState } from 'react';
import { BotanicalDivider } from '../components/BotanicalDivider';
import { Lightbox } from '../components/Lightbox';
import { ResponsiveImage } from '../components/ResponsiveImage';
import { galleryCategories, galleryItems, type GalleryCategory } from '../data/gallery';
import { usePageMeta } from '../hooks/usePageMeta';

export function GalleryPage() {
  usePageMeta({
    title: 'Property & Cottage Photo Gallery | Fortune Nest Wayanad',
    description:
      'View authentic photographs of Fortune Nest Resort & Service Villa, A-frame and forest-view cottages, garden walkways, and Wayanad surroundings.',
    path: '/gallery/',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Gallery', path: '/gallery/' },
    ],
  });

  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    selectedCategory === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#F7F2E5] pt-24">
      <section className="bg-[#073D25] py-16 text-center text-white sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D9AD32]">
            Visual Journey
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
            Gallery
          </h1>
          <BotanicalDivider light className="my-5" />
          <p className="text-sm leading-relaxed text-[#F7F2E5]/85 sm:text-base">
            Authentic photographs of Fortune Nest alongside representative landscapes of the surrounding Vythiri region.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Accessible Category Filter */}
          <div
            role="group"
            aria-label="Filter gallery by category"
            className="flex flex-wrap items-center justify-center gap-2.5 pb-10"
          >
            {galleryCategories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`min-h-[44px] rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#073D25] text-[#D9AD32]'
                      : 'border border-[#073D25]/20 bg-white text-[#073D25] hover:border-[#073D25]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Grid */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Open ${item.title} (${item.sourceLabel}) in full screen`}
                className="group relative aspect-[4/3] overflow-hidden rounded-md bg-white text-left shadow-sm cursor-pointer"
              >
                <ResponsiveImage
                  src={item.image}
                  alt={item.alt}
                  width={640}
                  height={480}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span
                  className={`absolute left-3 top-3 rounded-sm px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider backdrop-blur-sm ${
                    item.isPropertyPhoto
                      ? 'bg-[#073D25]/85 text-[#D9AD32]'
                      : 'bg-white/90 text-[#073D25]'
                  }`}
                >
                  {item.sourceLabel}
                </span>
                <div className="absolute inset-0 bg-gradient-to-t from-[#073D25]/85 via-transparent to-transparent opacity-80 sm:opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white sm:opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D9AD32]">
                    {item.category}
                  </p>
                  <p className="mt-0.5 font-serif text-xl font-medium">{item.title}</p>
                  <p className="mt-1 text-xs text-[#F7F2E5]/85">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <Lightbox
        images={filteredItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
}
